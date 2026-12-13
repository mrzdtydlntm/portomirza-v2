<script>
export default {
  name: "NAVBAR",
  data() {
    return {
      isMobileMenuOpen: false,
      navItems: [
        { id: "home", label: "Home" },
        { id: "about", label: "About" },
        { id: "services", label: "Roles" },
        { id: "education", label: "Experience" },
        { id: "work", label: "Work" },
        { id: "contact", label: "Contact" },
      ],
    };
  },
  methods: {
    toggleMobileMenu() {
      this.isMobileMenuOpen = !this.isMobileMenuOpen;
    },
    closeMobileMenu() {
      this.isMobileMenuOpen = false;
    },
  },
};
</script>

<template>
  <header class="ed-masthead" id="navbar">
    <div class="ed-container">
      <!-- Editorial issue / metadata strip (N6 Masthead) -->
      <div class="ed-issue-bar ed-mono">
        <span>BANDUNG, INDONESIA</span>
        <span class="ed-issue-center">SOFTWARE FULLSTACK · DEVOPS · SYSTEM ENGINEERING</span>
        <span>EDITION 2026</span>
      </div>

      <!-- Main masthead row -->
      <div class="ed-mast-row">
        <a
          href="#home"
          class="ed-wordmark ed-focus"
          aria-label="Mirza Aditya Deliantama — Home"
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
            <span class="ed-logo-primary ed-display">Mirza Aditya</span>
            <span class="ed-logo-sub ed-mono">Deliantama</span>
          </span>
        </a>

        <nav class="ed-nav" aria-label="Primary">
          <button
            type="button"
            class="ed-menu-toggle ed-focus"
            :aria-expanded="String(isMobileMenuOpen)"
            aria-controls="primary-nav-list"
            @click="toggleMobileMenu"
          >
            <span class="ed-mono">{{ isMobileMenuOpen ? "CLOSE" : "MENU" }}</span>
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
            <li v-for="item in navItems" :key="item.id">
              <a
                :href="`#${item.id}`"
                class="ed-nav-link ed-focus"
                @click="closeMobileMenu"
              >
                {{ item.label }}
              </a>
            </li>
            <li class="ed-nav-cta-item">
              <a
                href="https://drive.google.com/file/d/1ZiGINIJx16nrwvC33csx8SNSJ_Ofqqj2/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                class="ed-btn-outline ed-nav-cv"
                @click="closeMobileMenu"
              >
                Download CV
                <span class="ed-arrow ed-arrow-up" aria-hidden="true">↗</span>
              </a>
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
  gap: 1rem;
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
  font-size: clamp(1.15rem, 1.8vw, 1.35rem);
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
  gap: 0.5rem;
  min-height: 2.75rem;
  min-width: 2.75rem;
  padding: 0.4rem 0.75rem;
  border: var(--rule-hair) solid var(--color-rule-strong);
  background: transparent;
  color: var(--color-ink);
  font-size: 0.75rem;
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
  gap: 0.25rem;
  position: absolute;
  top: 100%;
  inset-inline: 0;
  padding: 1rem var(--page-gutter) 1.25rem;
  background-color: var(--color-paper);
  border-bottom: var(--rule-hair) solid var(--color-rule-strong);
  z-index: 60;
}

@media (prefers-reduced-motion: no-preference) {
  .ed-nav-list.is-open {
    opacity: 1;
    transform: translateY(0);
    transition: opacity var(--dur-short) var(--ease-out), transform var(--dur-short) var(--ease-out),
      display var(--dur-short);
    transition-behavior: allow-discrete;
  }

  @starting-style {
    .ed-nav-list.is-open {
      opacity: 0;
      transform: translateY(-6px);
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
  padding-top: 0.5rem;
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
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 1.5rem;
    padding: 0;
    border-bottom: 0;
    background: transparent;
  }

  .ed-nav-cta-item {
    padding-top: 0;
    margin-inline-start: 0.5rem;
  }
}
</style>
