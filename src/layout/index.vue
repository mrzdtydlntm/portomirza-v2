<script>
import Navbar from "../components/navbar.vue";
import Service from "../components/service.vue";
// import Blog from "../components/blog.vue";
// import Testimonial from "../components/testimonial.vue";
import Skill from "../components/skill.vue";
import Education from "../components/education.vue";
import Work from "../components/work.vue";
import Footer from "../components/footer.vue";
import { ref, onMounted, onUnmounted, watch, nextTick } from "vue";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useI18n } from "@/data/i18n";

gsap.registerPlugin(ScrollTrigger);

export default {
  name: "INDEX",
  components: {
    Navbar,
    Service,
    // Blog,
    // Testimonial,
    Skill,
    Education,
    Work,
    Footer,
  },
  setup() {
    const { locale, content, setLocale } = useI18n();
    const isSwitchingLang = ref(false);
    const spotlightEl = ref(null);
    let lenis = null;
    let tickerFn = null;
    let anchorClickHandler = null;
    let resizeNavHandler = null;
    let pointerMoveHandler = null;
    let pointerLeaveHandler = null;
    let spotRaf = 0;
    let langTimer = 0;
    let navObserver = null;
    let revealObserver = null;
    let scrollEndHandler = null;

    const getNavHeight = () => {
      const el = document.getElementById("navbar");
      return el ? Math.ceil(el.getBoundingClientRect().height) : 88;
    };

    onMounted(() => {
      document.body.classList.add("text-base", "antialiased", "font-normal");

      const syncNavOffset = () => {
        document.documentElement.style.setProperty("--nav-offset", `${getNavHeight()}px`);
      };
      syncNavOffset();
      resizeNavHandler = syncNavOffset;
      window.addEventListener("resize", resizeNavHandler, { passive: true });

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // Lenis smooth scrolling synced with GSAP ScrollTrigger
      if (!prefersReducedMotion) {
        lenis = new Lenis({
          duration: 1.15,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          wheelMultiplier: 0.95,
          touchMultiplier: 1.5,
        });

        lenis.on("scroll", ScrollTrigger.update);

        tickerFn = (time) => {
          if (lenis) lenis.raf(time * 1000);
        };
        gsap.ticker.add(tickerFn);
        gsap.ticker.lagSmoothing(0);

        // Route in-page anchor clicks (#about, #work, #contact, etc.) through Lenis
        anchorClickHandler = (event) => {
          const anchor = event.target.closest('a[href^="#"]');
          if (!anchor || !lenis) return;
          const href = anchor.getAttribute("href");
          if (!href || href === "#") return;
          const target = document.querySelector(href);
          if (!target) return;
          event.preventDefault();
          let targetY = 0;
          if (href === "#work") {
            targetY = Math.max(0, target.getBoundingClientRect().top + window.scrollY);
          } else if (href !== "#home") {
            targetY = Math.max(0, target.getBoundingClientRect().top + window.scrollY - getNavHeight());
          }
          lenis.scrollTo(targetY, { duration: 1.05 });
        };
        document.addEventListener("click", anchorClickHandler);
      }

      // Once-only scroll reveal via IntersectionObserver
      const observeUnrevealed = () => {
        if (!revealObserver) return;
        document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((el) => {
          revealObserver.observe(el);
        });
      };

      const revealNodes = Array.from(document.querySelectorAll("[data-reveal]"));
      if (!prefersReducedMotion && revealNodes.length && "IntersectionObserver" in window) {
        document.documentElement.classList.add("js-motion");
        revealObserver = new IntersectionObserver(
          (entries, obs) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            });
          },
          { rootMargin: "0px 0px -6% 0px", threshold: 0 }
        );
        observeUnrevealed();
      }

      watch(locale, () => {
        if (!prefersReducedMotion) {
          isSwitchingLang.value = true;
          clearTimeout(langTimer);
          langTimer = window.setTimeout(() => {
            isSwitchingLang.value = false;
          }, 190);
        }
        nextTick(observeUnrevealed);
      });

      // A · Desktop cursor spotlight (pointer: fine + reduced-motion safe, rAF throttled)
      const supportsFinePointer =
        window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      if (!prefersReducedMotion && supportsFinePointer && spotlightEl.value) {
        let nextX = 0;
        let nextY = 0;
        pointerMoveHandler = (e) => {
          nextX = e.clientX;
          nextY = e.clientY;
          if (spotRaf) return;
          spotRaf = window.requestAnimationFrame(() => {
            spotRaf = 0;
            if (!spotlightEl.value) return;
            spotlightEl.value.style.setProperty("--spot-x", `${nextX}px`);
            spotlightEl.value.style.setProperty("--spot-y", `${nextY}px`);
            spotlightEl.value.classList.add("is-active");
          });
        };
        pointerLeaveHandler = () => {
          if (spotlightEl.value) spotlightEl.value.classList.remove("is-active");
        };
        window.addEventListener("pointermove", pointerMoveHandler, { passive: true });
        document.documentElement.addEventListener("pointerleave", pointerLeaveHandler);
      }

      // Scrollspy: native scroll-target-group with IntersectionObserver fallback
      const navLinks = Array.from(document.querySelectorAll(".ed-nav-link"));
      const sections = Array.from(document.querySelectorAll("section[id], footer[id]"));
      const supportsScrollTargetGroup =
        typeof CSS !== "undefined" && CSS.supports("scroll-target-group: auto");

      if (supportsScrollTargetGroup) {
        scrollEndHandler = () => {
          try {
            const currentLink = document.querySelector(".ed-nav-link:target-current");
            navLinks.forEach((link) => {
              link.setAttribute("aria-current", link === currentLink ? "true" : "false");
            });
          } catch (e) {
            // Ignore if browser supports property without selector
          }
        };
        scrollEndHandler();
        document.addEventListener("scrollend", scrollEndHandler);
      } else if (sections.length && navLinks.length) {
        navObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              const id = entry.target.getAttribute("id");
              navLinks.forEach((link) => {
                const isActive = link.getAttribute("href") === `#${id}`;
                link.classList.toggle("target-current", isActive);
                link.setAttribute("aria-current", isActive ? "true" : "false");
              });
            });
          },
          { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
        );
        sections.forEach((section) => navObserver.observe(section));
      }
    });

    onUnmounted(() => {
      if (resizeNavHandler) window.removeEventListener("resize", resizeNavHandler);
      if (pointerMoveHandler) window.removeEventListener("pointermove", pointerMoveHandler);
      if (pointerLeaveHandler) {
        document.documentElement.removeEventListener("pointerleave", pointerLeaveHandler);
      }
      if (spotRaf) window.cancelAnimationFrame(spotRaf);
      clearTimeout(langTimer);
      if (anchorClickHandler) document.removeEventListener("click", anchorClickHandler);
      if (tickerFn) gsap.ticker.remove(tickerFn);
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
      if (navObserver) navObserver.disconnect();
      if (revealObserver) revealObserver.disconnect();
      if (scrollEndHandler) document.removeEventListener("scrollend", scrollEndHandler);
    });

    return {
      locale,
      content,
      setLocale,
      isSwitchingLang,
      spotlightEl,
    };
  },
};
</script>

<template>
  <div class="ed-shell">
    <!-- A · Ambient drafting grid + cursor spotlight -->
    <div class="ed-ambient-grid" aria-hidden="true"></div>
    <div ref="spotlightEl" class="ed-ambient-spotlight" aria-hidden="true"></div>

    <Navbar />
    <div class="ed-lang-fade" :class="{ 'is-switching': isSwitchingLang }">
      <main id="main-content">
        <slot />
        <Service />
        <Education />
        <Skill />
        <Work />
      </main>
      <Footer />
    </div>

    <!-- Floating bottom-left EN / ID switcher -->
    <div
      class="ed-floating-lang ed-mono"
      role="group"
      :aria-label="content.navbar.langAria"
    >
      <button
        type="button"
        class="ed-float-lang-btn ed-focus"
        :class="{ 'is-active': locale === 'en' }"
        :aria-pressed="String(locale === 'en')"
        @click="setLocale('en')"
      >
        EN
      </button>
      <span class="ed-float-lang-sep" aria-hidden="true">/</span>
      <button
        type="button"
        class="ed-float-lang-btn ed-focus"
        :class="{ 'is-active': locale === 'id' }"
        :aria-pressed="String(locale === 'id')"
        @click="setLocale('id')"
      >
        ID
      </button>
    </div>
  </div>
</template>

<style scoped>
.ed-shell {
  position: relative;
  min-height: 100vh;
  background-color: var(--color-paper);
  color: var(--color-ink);
}

/* A · Subtle architectural drafting grid & soft cursor halo */
.ed-ambient-grid,
.ed-ambient-spotlight {
  pointer-events: none;
  position: fixed;
  inset: 0;
  z-index: 30;
}

.ed-ambient-grid {
  background-image: linear-gradient(to right, rgba(24, 23, 21, 0.032) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(24, 23, 21, 0.032) 1px, transparent 1px);
  background-size: 36px 36px;
}

.ed-ambient-spotlight {
  opacity: 0;
  background: radial-gradient(
    280px circle at var(--spot-x, 50%) var(--spot-y, 30%),
    rgba(194, 65, 45, 0.075),
    transparent 70%
  );
  transition: opacity 320ms var(--ease-out);
}

.ed-ambient-spotlight.is-active {
  opacity: 1;
}

.ed-floating-lang {
  display: none;
  position: fixed;
  left: max(1rem, env(safe-area-inset-left));
  bottom: max(1rem, env(safe-area-inset-bottom));
  z-index: 45;
  align-items: center;
  background-color: var(--color-paper);
  border: var(--rule-hair) solid var(--color-rule-strong);
  border-radius: var(--radius-sharp);
  padding-inline: 0.25rem;
  box-shadow: 0 4px 16px rgba(24, 23, 21, 0.08);
}

@media (min-width: 60rem) {
  .ed-floating-lang {
    display: inline-flex;
  }
}

.ed-float-lang-btn {
  min-height: 2.75rem;
  min-width: 2.35rem;
  padding: 0.35rem 0.55rem;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  background: transparent;
  border: 0;
  color: var(--color-ink-muted);
  cursor: pointer;
  transition: color var(--dur-short) var(--ease-out);
}

.ed-float-lang-btn:hover {
  color: var(--color-ink);
}

.ed-float-lang-btn.is-active {
  color: var(--color-accent);
  font-weight: 600;
}

.ed-float-lang-sep {
  font-size: 0.72rem;
  color: var(--color-rule);
  user-select: none;
}
</style>
