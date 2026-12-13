<script>
import Navbar from "../components/navbar.vue";
import Service from "../components/service.vue";
// import Blog from "../components/blog.vue";
// import Testimonial from "../components/testimonial.vue";
import Skill from "../components/skill.vue";
import Education from "../components/education.vue";
import Work from "../components/work.vue";
import Footer from "../components/footer.vue";
import { onMounted, onUnmounted } from "vue";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
    let lenis = null;
    let tickerFn = null;
    let anchorClickHandler = null;
    let resizeNavHandler = null;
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
          { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
        );
        revealNodes.forEach((el) => revealObserver.observe(el));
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

    return {};
  },
};
</script>

<template>
  <div class="ed-shell">
    <Navbar />
    <main id="main-content">
      <slot />
      <Service />
      <Education />
      <Skill />
      <Work />
    </main>
    <Footer />
  </div>
</template>

<style scoped>
.ed-shell {
  min-height: 100vh;
  background-color: var(--color-paper);
  color: var(--color-ink);
}
</style>
