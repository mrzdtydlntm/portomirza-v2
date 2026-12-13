<script>
import Layout from "../layout/index.vue";

export default {
  name: "INDEX",
  components: {
    Layout,
  },
  data() {
    return {
      stats: [
        { value: "6+", label: "Years in production" },
        { value: "50+", label: "Projects shipped" },
        { value: "30+", label: "Clients & teams" },
      ],
      socials: [
        { label: "GitHub", href: "https://github.com/mrzdtydlntm" },
        { label: "GitLab", href: "https://gitlab.com/mrzdtydlntm" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/mrzdtydlntm/" },
        { label: "Instagram", href: "https://www.instagram.com/hoyitsmir/" },
      ],
    };
  },
  mounted() {
    document.documentElement.setAttribute("dir", "ltr");
  },
};
</script>

<template>
  <Layout>
    <!-- Hero: H2 Split Diptych -->
    <section id="home" tabindex="-1" class="ed-hero">
      <div class="ed-container">
        <div class="ed-hero-grid">
          <!-- Left column: positioning, CTAs, stat strip -->
          <div class="ed-hero-copy">
            <p class="ed-kicker ed-mono ed-enter" style="--i: 0">
              FULLSTACK SOFTWARE ENGINEER · DEVOPS · SYSTEM ENGINEER
            </p>

            <h1 class="ed-hero-title ed-display ed-enter" style="--i: 1">
              Mirza Aditya Deliantama
            </h1>

            <p class="ed-hero-sub ed-display ed-enter" style="--i: 2">
              Building end-to-end web applications, resilient cloud infrastructure, and high-performance systems.
            </p>

            <p class="ed-hero-lede ed-enter" style="--i: 3">
              Over six years shipping full-stack products with Go, Node.js, Next.js, and Vue.js alongside
              Kubernetes and Terraform infrastructure — from hands-on architecture and performance tuning to leading
              engineering and security operations.
            </p>

            <div class="ed-hero-actions ed-enter" style="--i: 4">
              <a href="#work" class="ed-btn-primary">
                Explore Selected Work
                <span class="ed-arrow" aria-hidden="true">→</span>
              </a>
              <a
                href="https://drive.google.com/file/d/1ZiGINIJx16nrwvC33csx8SNSJ_Ofqqj2/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                class="ed-btn-outline"
              >
                Download CV
                <span class="ed-arrow ed-arrow-up" aria-hidden="true">↗</span>
              </a>
              <a href="#contact" class="ed-link">
                Send an Email
                <span class="ed-arrow" aria-hidden="true">→</span>
              </a>
            </div>

            <!-- T4 Numbered Stat Strip -->
            <dl class="ed-stat-strip ed-enter" style="--i: 5">
              <div v-for="stat in stats" :key="stat.label" class="ed-stat-item">
                <dt class="ed-stat-label">{{ stat.label }}</dt>
                <dd class="ed-stat-value ed-display ed-mono">{{ stat.value }}</dd>
              </div>
            </dl>
          </div>

          <!-- Right column: Editorial portrait figure -->
          <div class="ed-hero-media">
            <figure class="ed-portrait-figure ed-enter-media">
              <div class="ed-portrait-frame">
                <img
                  src="@/assets/images/mrz-img.png"
                  alt="Portrait of Mirza Aditya Deliantama"
                  width="750"
                  height="751"
                  loading="eager"
                  fetchpriority="high"
                  class="ed-portrait-img"
                />
              </div>
              <figcaption class="ed-portrait-caption ed-mono">
                <span>FIG. 01 — ME, MYSELF, AND I</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>

    <!-- About: S1 Left-margin numbered -->
    <section id="about" tabindex="-1" class="ed-about">
      <div class="ed-container">
        <div class="ed-section-grid">
          <!-- Margin label -->
          <div class="ed-margin-col" data-reveal style="--i: 0">
            <p class="ed-section-num ed-mono">01 — ABOUT</p>
            <p class="ed-margin-note">
              BSc Physics, Padjadjaran University. Now engineering full-stack &amp; cloud systems from Bandung.
            </p>
          </div>

          <!-- Wide editorial body -->
          <div class="ed-about-body" data-reveal style="--i: 1">
            <h2 class="ed-section-title ed-display">
              Just call me Mirza — a fullstack &amp; DevOps engineer who builds fast systems that stay up.
            </h2>

            <div class="ed-prose">
              <p>
                I started in theoretical physics at Padjadjaran University, which trained me to break complex
                problems into clean, testable models. Over the past 6+ years, I have applied that discipline across
                the full stack — building scalable APIs in Go and Node.js, crafting responsive interfaces in
                Next.js and Vue.js, tuning end-to-end performance, and automating deployments with Docker,
                Kubernetes, and Terraform.
              </p>
              <p>
                Alongside hands-on coding at Xtremax, I have led engineering delivery and infrastructure security as
                an IT DevOps &amp; Security Manager at IDE Asia and Assistant Vice President of Engineering at
                PLABS.ID.
              </p>
            </div>

            <!-- Hairline fact ledger -->
            <dl class="ed-ledger">
              <div class="ed-ledger-row">
                <dt class="ed-mono">EMAIL</dt>
                <dd>
                  <a href="mailto:me@mrzdtydlntm.my.id" class="ed-ledger-link ed-focus">
                    me@mrzdtydlntm.my.id
                  </a>
                </dd>
              </div>
              <div class="ed-ledger-row">
                <dt class="ed-mono">PHONE</dt>
                <dd>
                  <a href="tel:+6281394473670" class="ed-ledger-link ed-focus">
                    +62 813-9447-3670
                  </a>
                </dd>
              </div>
              <div class="ed-ledger-row">
                <dt class="ed-mono">LANGUAGES</dt>
                <dd>Indonesia · English</dd>
              </div>
              <div class="ed-ledger-row">
                <dt class="ed-mono">INTERESTS</dt>
                <dd>Tech · Music · Games</dd>
              </div>
              <div class="ed-ledger-row">
                <dt class="ed-mono">MEETING</dt>
                <dd>
                  <a
                    href="https://calendar.app.google/3YD6cLPi4VdLWFYL6"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="ed-ledger-link ed-focus"
                  >
                    Book a 30-min call ↗
                  </a>
                </dd>
              </div>
              <div class="ed-ledger-row">
                <dt class="ed-mono">PROFILES</dt>
                <dd class="ed-social-list">
                  <a
                    v-for="social in socials"
                    :key="social.label"
                    :href="social.href"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="ed-ledger-link ed-focus"
                  >
                    {{ social.label }} ↗
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  </Layout>
</template>

<style scoped>
/* ── HERO (H2 Split Diptych) ── */
.ed-hero {
  padding-block: clamp(2.25rem, 6vw, 5rem) clamp(3.25rem, 7vw, 5.5rem);
}

.ed-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: clamp(2.5rem, 5vw, 4.5rem);
  align-items: center;
}

@media (max-width: 58rem) {
  .ed-hero-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 2.5rem;
  }
}

.ed-hero-copy {
  min-width: 0;
}

.ed-kicker {
  margin: 0 0 1.25rem;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  color: var(--color-accent);
}

.ed-hero-title {
  margin: 0;
  font-size: clamp(2.4rem, 5.2vw, 4.35rem);
  font-weight: 500;
  line-height: 1.02;
  color: var(--color-ink);
}

.ed-hero-sub {
  margin: 1.1rem 0 0;
  font-size: clamp(1.2rem, 2vw, 1.55rem);
  font-weight: 400;
  line-height: 1.35;
  color: var(--color-ink);
  max-width: 36ch;
}

.ed-hero-lede {
  margin: 1.25rem 0 0;
  font-size: 1rem;
  line-height: 1.7;
  color: var(--color-ink-muted);
  max-width: 56ch;
}

.ed-hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.85rem 1rem;
  margin-top: 2rem;
}

/* T4 Numbered Stat Strip */
.ed-stat-strip {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem 1.25rem;
  margin: 2.25rem 0 0;
  padding-top: 1.5rem;
  border-top: var(--rule-hair) solid var(--color-rule);
}

@media (max-width: 22rem) {
  .ed-stat-strip {
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
  }
}

.ed-stat-item {
  display: flex;
  flex-direction: column-reverse;
  gap: 0.25rem;
}

.ed-stat-value {
  margin: 0;
  font-size: clamp(1.65rem, 2.5vw, 2.25rem);
  font-weight: 500;
  line-height: 1;
  color: var(--color-ink);
}

.ed-stat-label {
  font-size: 0.8125rem;
  color: var(--color-ink-muted);
}

/* Right Column: Portrait Diptych */
.ed-hero-media {
  min-width: 0;
  padding-inline-start: clamp(0rem, 3vw, 2.5rem);
  border-inline-start: var(--rule-hair) solid var(--color-rule);
}

@media (max-width: 58rem) {
  .ed-hero-media {
    padding-inline-start: 0;
    border-inline-start: 0;
    padding-top: 2rem;
    border-top: var(--rule-hair) solid var(--color-rule);
  }
}

.ed-portrait-figure {
  margin: 0;
}

.ed-portrait-frame {
  position: relative;
  background-color: var(--color-paper-2);
  border: var(--rule-hair) solid var(--color-rule);
  overflow: hidden;
  aspect-ratio: 4 / 4.4;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.ed-portrait-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
}

.ed-portrait-caption {
  display: flex;
  justify-content: center;
  text-align: center;
  margin-top: 0.75rem;
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  color: var(--color-ink-muted);
}

/* ── ABOUT (S1 Left-margin numbered) ── */
.ed-about {
  padding-block: clamp(3.5rem, 7vw, 6rem);
  border-top: var(--rule-hair) solid var(--color-rule);
}

.ed-margin-col {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.ed-section-num {
  margin: 0;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  color: var(--color-accent);
}

.ed-margin-note {
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.6;
  color: var(--color-ink-muted);
}

.ed-about-body {
  min-width: 0;
}

.ed-section-title {
  margin: 0;
  font-size: clamp(1.65rem, 3vw, 2.45rem);
  font-weight: 500;
  line-height: 1.18;
  color: var(--color-ink);
  max-width: 28ch;
}

.ed-prose {
  margin-top: 1.5rem;
  display: grid;
  gap: 1rem;
  max-width: 64ch;
  font-size: 1rem;
  line-height: 1.75;
  color: var(--color-ink-muted);
}

.ed-prose p {
  margin: 0;
}

.ed-ledger {
  margin: 2.5rem 0 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border-top: var(--rule-hair) solid var(--color-rule);
}

@media (max-width: 40rem) {
  .ed-ledger {
    grid-template-columns: minmax(0, 1fr);
  }
}

.ed-ledger-row {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 1.15rem 1rem 1.15rem 0;
  border-bottom: var(--rule-hair) solid var(--color-rule);
}

.ed-ledger-row dt {
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  color: var(--color-ink-muted);
}

.ed-ledger-row dd {
  margin: 0;
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--color-ink);
}

.ed-ledger-link {
  color: var(--color-ink);
  text-decoration: underline;
  text-decoration-color: var(--color-rule);
  text-underline-offset: 0.25em;
  transition: color 160ms var(--ease-editorial), text-decoration-color 160ms var(--ease-editorial);
}

.ed-ledger-link:hover {
  color: var(--color-accent);
  text-decoration-color: var(--color-accent);
}

.ed-social-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
}
</style>
