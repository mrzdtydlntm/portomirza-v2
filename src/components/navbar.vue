<script>
import { ref, watch, onUnmounted } from "vue";
import { useI18n } from "@/data/i18n";

export default {
  name: "NAVBAR",
  setup() {
    const { locale, content, routes, setLocale } = useI18n();
    const isMobileMenuOpen = ref(false);

    const toggleMobileMenu = () => {
      isMobileMenuOpen.value = !isMobileMenuOpen.value;
    };

    const closeMobileMenu = () => {
      isMobileMenuOpen.value = false;
    };

    const pickLocale = (lang) => {
      setLocale(lang);
      isMobileMenuOpen.value = false;
    };

    watch(isMobileMenuOpen, (open) => {
      if (typeof document !== "undefined") {
        document.body.style.overflow = open ? "hidden" : "";
      }
    });

    onUnmounted(() => {
      if (typeof document !== "undefined") {
        document.body.style.overflow = "";
      }
    });

    return {
      locale,
      content,
      routes,
      pickLocale,
      isMobileMenuOpen,
      toggleMobileMenu,
      closeMobileMenu,
    };
  },
};
</script>

<template>
  <header class="ed-masthead" id="navbar">
    <div class="ed-container">
      <!-- Editorial issue / metadata strip (N6 Masthead) -->
      <div class="ed-issue-bar ed-mono">
        <span>{{ content.navbar.location }}</span>
        <span class="ed-issue-center">{{ content.navbar.discipline }}</span>
      </div>

      <!-- Main masthead row -->
      <div class="ed-mast-row">
        <a
          href="#home"
          class="ed-wordmark ed-focus"
          :aria-label="content.navbar.homeAria"
        >
          <svg
            class="ed-logo-mark"
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M9 4H4V11M27 4H32V11M9 32H4V25M27 32H32V25"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="square"
            />
            <text
              x="18"
              y="23.5"
              text-anchor="middle"
              fill="currentColor"
              class="ed-logo-letter"
            >
              M
            </text>
            <rect x="25.5" y="24" width="3.5" height="3.5" fill="var(--color-accent)" />
          </svg>
          <span class="ed-logo-text">
            <span class="ed-logo-primary ed-display">{{ content.navbar.brandFirst }}</span>
            <span class="ed-logo-sub ed-mono">{{ content.navbar.brandLast }}</span>
          </span>
        </a>

        <nav class="ed-nav" :aria-label="content.navbar.primaryNavAria">
            <button
              type="button"
              class="ed-menu-toggle ed-focus"
              :aria-expanded="String(isMobileMenuOpen)"
              aria-controls="primary-nav-list"
              @click="toggleMobileMenu"
            >
              <span class="ed-mono">
                {{ isMobileMenuOpen ? content.navbar.menuClose : content.navbar.menuOpen }}
              </span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  v-if="!isMobileMenuOpen"
                  d="M4 7H20M4 12H20M4 17H20"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="square"
                />
                <path
                  v-else
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="square"
                />
              </svg>
            </button>

            <ul
              id="primary-nav-list"
              class="ed-nav-list"
              :class="{ 'is-open': isMobileMenuOpen }"
            >
              <li
                v-for="(item, idx) in routes.nav"
                :key="item.id"
                :style="{ '--row': idx }"
              >
                <a
                  :href="`#${item.id}`"
                  class="ed-nav-link ed-focus"
                  @click="closeMobileMenu"
                >
                  {{ content.navbar.links[item.key] }}
                </a>
              </li>
              <li class="ed-nav-cta-item" :style="{ '--row': routes.nav.length }">
                <a
                  :href="routes.external.cv"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="ed-btn-outline ed-nav-cv"
                  @click="closeMobileMenu"
                >
                  {{ content.navbar.downloadCv }}
                  <span class="ed-arrow ed-arrow-up" aria-hidden="true">↗</span>
                </a>
                <div
                  class="ed-mobile-lang ed-mono"
                  role="group"
                  :aria-label="content.navbar.langAria"
                >
                  <button
                    type="button"
                    class="ed-mobile-lang-btn ed-focus"
                    :class="{ 'is-active': locale === 'en' }"
                    :aria-pressed="String(locale === 'en')"
                    @click="pickLocale('en')"
                  >
                    EN
                  </button>
                  <span class="ed-mobile-lang-sep" aria-hidden="true">/</span>
                  <button
                    type="button"
                    class="ed-mobile-lang-btn ed-focus"
                    :class="{ 'is-active': locale === 'id' }"
                    :aria-pressed="String(locale === 'id')"
                    @click="pickLocale('id')"
                  >
                    ID
                  </button>
                </div>
              </li>
            </ul>
          </nav>
      </div>
    </div>

    <div class="ed-mast-rule-wrap" aria-hidden="true">
      <hr class="ed-rule-double ed-mast-rule" />
      <span class="ed-scroll-progress"></span>
    </div>
  </header>
</template>

<style scoped>
.ed-masthead {
  position: sticky;
  top: 0;
  z-index: 50;
  background-color: var(--color-paper);
  color: var(--color-ink);
}

.ed-issue-bar {
  display: none;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-block: 0.5rem;
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  color: var(--color-ink-muted);
  border-bottom: var(--rule-hair) solid var(--color-rule);
}

@media (min-width: 48rem) {
  .ed-issue-bar {
    display: flex;
  }
}

.ed-issue-center {
  display: none;
}

@media (min-width: 48rem) {
  .ed-issue-center {
    display: inline;
  }
}

.ed-mast-row {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-block: 0.75rem;
}

@media (min-width: 48rem) {
  .ed-mast-row {
    gap: 1.25rem;
    padding-block: 0.85rem;
  }
}

.ed-wordmark {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  color: var(--color-ink);
  white-space: nowrap;
  text-decoration: none;
  transition: color var(--dur-short) var(--ease-out);
}

.ed-wordmark:hover {
  color: var(--color-accent);
}

.ed-logo-mark {
  flex-shrink: 0;
  display: block;
  transition: transform var(--dur-short) var(--ease-out);
}

.ed-wordmark:hover .ed-logo-mark {
  transform: scale(1.04);
}

.ed-logo-letter {
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 600;
}

.ed-logo-text {
  display: flex;
  flex-direction: column;
  line-height: 1;
}

.ed-logo-primary {
  font-size: clamp(1.1rem, 1.8vw, 1.35rem);
  font-weight: 500;
  line-height: 1.05;
}

.ed-logo-sub {
  margin-top: 0.2rem;
  font-size: 0.625rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--color-ink-muted);
}

.ed-nav {
  display: flex;
  align-items: center;
}

.ed-menu-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 2.75rem;
  min-width: 2.75rem;
  padding: 0.4rem 0.65rem;
  border: var(--rule-hair) solid var(--color-rule-strong);
  background: transparent;
  color: var(--color-ink);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  cursor: pointer;
}

.ed-nav-list {
  display: none;
  list-style: none;
  margin: 0;
  padding: 0;
}

.ed-nav-list.is-open {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: fixed;
  top: var(--nav-offset, 4.5rem);
  right: 0;
  bottom: 0;
  left: 0;
  padding: 1.5rem var(--page-gutter) max(2rem, env(safe-area-inset-bottom));
  background-color: var(--color-paper);
  overflow-y: auto;
  z-index: 60;
}

.ed-nav-list.is-open > li:not(.ed-nav-cta-item) {
  border-bottom: var(--rule-hair) solid var(--color-rule);
}

.ed-nav-list.is-open .ed-nav-link {
  width: 100%;
  padding-block: 0.9rem;
  padding-inline: 0;
  font-family: var(--font-display);
  font-size: clamp(1.65rem, 6vw, 2.15rem);
  font-weight: 500;
  color: var(--color-ink);
}

.ed-nav-list.is-open .ed-nav-link::after {
  display: none;
}

.ed-nav-list.is-open .ed-nav-cta-item {
  margin-top: auto;
  padding-top: 1.5rem;
}

@media (max-width: 59.99rem) and (prefers-reduced-motion: no-preference) {
  .ed-nav-list.is-open {
    perspective: 900px;
    animation: ed-menu-curtain 360ms var(--ease-out) both;
  }

  .ed-nav-list.is-open > li {
    transform-origin: top center;
    animation: ed-menu-fold 460ms var(--ease-out) both;
    animation-delay: calc(var(--row, 0) * 55ms + 70ms);
  }

  @keyframes ed-menu-curtain {
    from {
      opacity: 0;
      clip-path: inset(0 0 100% 0);
    }
    to {
      opacity: 1;
      clip-path: inset(0 0 0 0);
    }
  }

  @keyframes ed-menu-fold {
    from {
      opacity: 0;
      transform: rotateX(-28deg) translateY(-10px);
    }
    to {
      opacity: 1;
      transform: rotateX(0deg) translateY(0);
    }
  }
}

.ed-nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  padding-inline: 0.25rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-ink-muted);
  white-space: nowrap;
  text-decoration: none;
  transition: color var(--dur-short) var(--ease-out);
}

.ed-nav-link::after {
  content: "";
  position: absolute;
  inset-inline: 0.25rem;
  bottom: 0.55rem;
  height: 1.5px;
  background-color: var(--color-accent);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform var(--dur-short) var(--ease-out);
}

.ed-nav-link:hover {
  color: var(--color-ink);
}

.ed-nav-link:hover::after,
.ed-nav-link:is(:target-current, .target-current)::after {
  transform: scaleX(1);
}

.ed-nav-cta-item {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  padding-top: 0.65rem;
}

.ed-mobile-lang {
  display: inline-flex;
  align-items: center;
  border: var(--rule-hair) solid var(--color-rule-strong);
  border-radius: var(--radius-sharp);
  padding-inline: 0.25rem;
}

.ed-mobile-lang-btn {
  min-height: 2.75rem;
  min-width: 2.5rem;
  padding: 0.35rem 0.6rem;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  background: transparent;
  border: 0;
  color: var(--color-ink-muted);
  cursor: pointer;
  transition: color var(--dur-short) var(--ease-out);
}

.ed-mobile-lang-btn.is-active {
  color: var(--color-accent);
  font-weight: 600;
}

.ed-mobile-lang-sep {
  font-size: 0.72rem;
  color: var(--color-rule);
  user-select: none;
}

.ed-nav-cv {
  padding: 0.45rem 0.95rem;
  font-size: 0.8125rem;
}

.ed-mast-rule-wrap {
  position: relative;
}

.ed-mast-rule {
  margin: 0;
}

.ed-scroll-progress {
  display: none;
}

@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    .ed-scroll-progress {
      display: block;
      position: absolute;
      inset-inline: 0;
      bottom: 0;
      height: 2px;
      background-color: var(--color-accent);
      transform-origin: left center;
      transform: scaleX(0);
      animation: ed-read-progress linear both;
      animation-timeline: scroll(root);
    }

    @keyframes ed-read-progress {
      from {
        transform: scaleX(0);
      }
      to {
        transform: scaleX(1);
      }
    }
  }
}

@media (min-width: 60rem) {
  .ed-menu-toggle {
    display: none;
  }

  .ed-nav-list,
  .ed-nav-list.is-open {
    position: static;
    inset: auto;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-end;
    gap: 1.35rem;
    padding: 0;
    overflow: visible;
    background: transparent;
  }

  .ed-nav-list.is-open > li:not(.ed-nav-cta-item) {
    border-bottom: 0;
  }

  .ed-nav-list.is-open .ed-nav-link {
    width: auto;
    padding-block: 0;
    padding-inline: 0.25rem;
    font-family: var(--font-body);
    font-size: 0.875rem;
    color: var(--color-ink-muted);
  }

  .ed-nav-list.is-open .ed-nav-link::after {
    display: block;
  }

  .ed-nav-cta-item,
  .ed-nav-list.is-open .ed-nav-cta-item {
    margin-top: 0;
    padding-top: 0;
    margin-inline-start: 0.35rem;
  }

  .ed-mobile-lang {
    display: none;
  }
}
</style>
