<script>
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default {
  name: "WORK",
  data() {
    return {
      activeFilter: "all",
      activeIndex: 0,
      filters: [
        { id: "all", label: "All Work" },
        { id: "product", label: "Product & SaaS" },
        { id: "enterprise", label: "Gov & Enterprise" },
        { id: "iot", label: "IoT & Data" },
      ],
      projects: [
        {
          id: "rallyrank",
          category: "product",
          kind: "Sport & Gamification Platform",
          title: "RallyRank",
          summary:
            "All-in-one community and club management platform for Padel tennis — streamlining member registration, automated matchmaking, tournaments, real-time scoreboards, and active rankings.",
          stack: ["Next.js", "Go"],
          href: "https://www.rallyrank.id",
          cta: "Visit Project",
          image: require("@/assets/images/work/rallyrank.png"),
        },
        {
          id: "faxtor-assessment",
          category: "product",
          kind: "Psychology Assessment Platform",
          title: "Faxtor Online Assessment",
          summary:
            "Psychological testing platform measuring cognitive, behavioral, and habitual profiles for candidates — used by 1,000+ participants across Indonesian enterprises.",
          stack: ["Next.js", "Go", "Kubernetes"],
          href: "https://carrol-dash.online-assessment.co.id",
          cta: "Visit Project",
          image: require("@/assets/images/work/carrol.png"),
        },
        {
          id: "katahukum",
          category: "product",
          kind: "Legal Tech Platform",
          title: "KataHukum",
          summary:
            "Legal information platform indexing Indonesian statutes and articles with a typo-tolerant, text-similarity search engine so users locate relevant regulations fast.",
          stack: ["Next.js", "Go", "Kubernetes"],
          href: "https://katahukum.id",
          cta: "Visit Project",
          image: require("@/assets/images/work/katahukum.png"),
        },
        {
          id: "eclip",
          category: "enterprise",
          kind: "Media Monitoring & Sentiment WebApp",
          title: "E-Clip (West Java Gov)",
          summary:
            "Centralized news-clipping and sentiment monitoring platform helping West Java government officials track and analyze public media coverage.",
          stack: ["Next.js", "Go"],
          href: "https://eclip.jabarprov.go.id",
          cta: "Visit Project",
          image: require("@/assets/images/work/eclip.png"),
        },
        {
          id: "atr-bpn",
          category: "enterprise",
          kind: "3D Geospatial Web Map",
          title: "ATR/BPN Geospatial Map",
          summary:
            "Interactive spatial web application built on Bing Maps for measuring distances, areas, land parcels, and 3D building assets.",
          stack: ["React", "ExpressJS"],
          href: "https://bhumi.atrbpn.go.id/peta",
          cta: "Visit Project",
          image: require("@/assets/images/work/jica.png"),
        },
        {
          id: "emx",
          category: "product",
          kind: "Employee Engagement Platform",
          title: "Employee Experience (EMX)",
          summary:
            "Chat-driven employee assessment and feedback platform that scores responses and tracks team engagement and performance trends over time.",
          stack: ["Next.js", "Go"],
          href: "https://app.employee-experience.id",
          cta: "Visit Project",
          image: require("@/assets/images/work/emx.png"),
        },
        {
          id: "spiffify",
          category: "product",
          kind: "Wardrobe & Outfit Planner",
          title: "Spiffify",
          summary:
            "Wardrobe catalog and outfit-suggestion app allowing users to annotate individual clothing items and curate daily looks effortlessly.",
          stack: ["Vue.js", "ExpressJS", "Flutter"],
          href: "https://play.google.com/store/apps/details?id=app.spiffify.spiffify_app&hl=en",
          cta: "View on Play Store",
          image: require("@/assets/images/work/spiffify.png"),
        },
        {
          id: "icdr",
          category: "enterprise",
          kind: "Research Organization Portal",
          title: "Indonesian Center for Drugs Research",
          summary:
            "Public portal for ICDR presenting pharmaceutical regulatory research alongside embedded interactive Tableau visualizations.",
          stack: ["Next.js", "Go"],
          href: "https://icdr.or.id",
          cta: "Visit Project",
          image: require("@/assets/images/work/icdr.png"),
        },
        {
          id: "avivid",
          category: "enterprise",
          kind: "MarTech Web Platform",
          title: "AviviD.ai",
          summary:
            "International web platform for a Taiwan-based MarTech company delivering customer-behavior analytics to enterprise clients.",
          stack: ["Next.js", "Node.js", "Strapi"],
          href: "https://global.avividai.com/en",
          cta: "Visit Project",
          image: require("@/assets/images/work/avivid.png"),
        },
        {
          id: "crystalsea",
          category: "product",
          kind: "E-Commerce WebApp",
          title: "Crystal of The Sea",
          summary:
            "Storefront and transaction web application for a Singapore-based healthy food brand specializing in anchovy and natural food products.",
          stack: ["Next.js", "Vue.js", "ExpressJS"],
          href: "https://crystalsea.sg",
          cta: "Visit Project",
          image: require("@/assets/images/work/crystalsea.png"),
        },
        {
          id: "singgalang",
          category: "enterprise",
          kind: "Precious Goods Inventory",
          title: "Singgalang Inventory",
          summary:
            "Barcode-enabled inventory management system tailored for gold and diamond retailers to maintain accurate, auditable stock records.",
          stack: ["Vue.js", "Laravel", "Go"],
          href: "https://infinity88.id",
          cta: "Visit Project",
          image: require("@/assets/images/work/singgalang.png"),
        },
        {
          id: "faxtor-profile",
          category: "enterprise",
          kind: "Corporate Web Portal",
          title: "Faxtor Indonesia",
          summary:
            "Company profile and psychological-instrument showcase detailing Faxtor's assessment catalog and practitioner directory.",
          stack: ["Next.js", "Go"],
          href: "https://faxtor.co.id",
          cta: "Visit Project",
          image: require("@/assets/images/work/faxtor.png"),
        },
        {
          id: "mastermine",
          category: "iot",
          kind: "IoT Telemetry & Control",
          title: "Mastermine",
          summary:
            "Real-time microcontroller telemetry dashboard enabling operators to stream sensor data via Kafka and trigger remote actuators from the web.",
          stack: ["Nuxt.js", "Go", "Apache Kafka"],
          href: "",
          cta: "",
          image: require("@/assets/images/work/mastermine.png"),
        },
        {
          id: "mqtt-ubs",
          category: "iot",
          kind: "IoT Monitoring WebApp",
          title: "POC MQTT UBS",
          summary:
            "Real-time device fleet monitoring interface powered by an MQTT Paho broker for tracking connected hardware status.",
          stack: ["Nuxt.js", "Go", "MQTT"],
          href: "",
          cta: "",
          image: require("@/assets/images/work/ubs.png"),
        },
        {
          id: "teraa",
          category: "iot",
          kind: "Instrument Measurement WebApp",
          title: "Teraa",
          summary:
            "Environmental and laboratory measurement platform recording instrument parameters such as pH and wastewater telemetry.",
          stack: ["Nuxt.js", "Go"],
          href: "",
          cta: "",
          image: require("@/assets/images/work/teraa.png"),
        },
        {
          id: "kifisika",
          category: "enterprise",
          kind: "Academic Backoffice System",
          title: "Aplikasi Penilaian Dosen",
          summary:
            "Backoffice evaluation portal for the Physics Department at Padjadjaran University tracking lecturer Scopus journal publications.",
          stack: ["Python", "Django", "HTML/CSS/JS"],
          href: "",
          cta: "",
          image: require("@/assets/images/work/kifisika.png"),
        },
      ],
    };
  },
  computed: {
    filteredProjects() {
      if (this.activeFilter === "all") return this.projects;
      return this.projects.filter((p) => p.category === this.activeFilter);
    },
    formattedTotal() {
      return String(this.filteredProjects.length).padStart(2, "0");
    },
    formattedCurrent() {
      return String(Math.min(this.activeIndex + 1, this.filteredProjects.length)).padStart(2, "0");
    },
  },
  mounted() {
    this._mm = null;
    this._onLoadRefresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", this._onLoadRefresh);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
    this.$nextTick(() => {
      this.setupHorizontalScroll();
    });
  },
  beforeUnmount() {
    if (this._onLoadRefresh) {
      window.removeEventListener("load", this._onLoadRefresh);
      this._onLoadRefresh = null;
    }
    if (this._mm) {
      this._mm.revert();
      this._mm = null;
    }
  },
  methods: {
    countFor(id) {
      if (id === "all") return this.projects.length;
      return this.projects.filter((p) => p.category === id).length;
    },
    formatIndex(idx) {
      return String(idx + 1).padStart(2, "0");
    },
    setProgressVisual(progress) {
      if (this.$refs.progressFill) {
        this.$refs.progressFill.style.transform = `scaleX(${Math.max(0.06, progress)})`;
      }
    },
    async setFilter(id) {
      if (this.activeFilter === id) return;
      this.activeFilter = id;
      this.activeIndex = 0;
      this.setProgressVisual(0);

      if (this._mm) {
        this._mm.revert();
        this._mm = null;
      }

      await this.$nextTick();

      if (this.$refs.viewport) {
        this.$refs.viewport.scrollLeft = 0;
      }
      if (this.$refs.track) {
        gsap.set(this.$refs.track, { clearProps: "x" });
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!prefersReduced) {
          const cards = this.$refs.track.querySelectorAll(".ed-hcard");
          if (cards.length) {
            gsap.fromTo(
              cards,
              { opacity: 0, y: 16 },
              {
                opacity: 1,
                y: 0,
                duration: 0.48,
                stagger: 0.045,
                ease: "power3.out",
                clearProps: "transform,opacity",
              }
            );
          }
        }
      }

      this.setupHorizontalScroll();
      ScrollTrigger.refresh();
    },
    setupHorizontalScroll() {
      const stage = this.$refs.pinStage;
      const viewport = this.$refs.viewport;
      const track = this.$refs.track;
      if (!stage || !viewport || !track) return;

      this._mm = gsap.matchMedia();

      this._mm.add("(prefers-reduced-motion: no-preference)", () => {
        const getScrollAmount = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
        if (getScrollAmount() <= 4) {
          this.setProgressVisual(1);
          return;
        }

        const total = this.filteredProjects.length;
        const isMobile = window.matchMedia("(max-width: 767px)").matches;
        this.setProgressVisual(0);

        gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => `+=${getScrollAmount()}`,
            pin: true,
            scrub: isMobile ? 0.65 : 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              this.setProgressVisual(self.progress);
              const nextIdx = Math.min(total - 1, Math.floor(self.progress * total));
              if (nextIdx !== this.activeIndex) {
                this.activeIndex = nextIdx;
              }
            },
          },
        });
      });
    },
  },
};
</script>

<template>
  <section id="work" tabindex="-1" class="ed-work">
    <div ref="pinStage" class="ed-work-stage">
      <!-- Editorial header + filter bar + horizontal scroll progress -->
      <div class="ed-container">
        <div class="ed-work-top">
          <div class="ed-work-heading">
            <p class="ed-section-num ed-mono">05 — SELECTED WORK</p>
            <h2 class="ed-section-title ed-display">Selected Projects</h2>
          </div>

          <div class="ed-work-controls">
            <div class="ed-filters" role="group" aria-label="Filter projects by category">
              <button
                v-for="f in filters"
                :key="f.id"
                type="button"
                class="ed-filter-btn ed-mono ed-focus"
                :class="{ 'is-active': activeFilter === f.id }"
                :aria-pressed="String(activeFilter === f.id)"
                @click="setFilter(f.id)"
              >
                {{ f.label }} ({{ countFor(f.id) }})
              </button>
            </div>

            <div class="ed-progress-bar-wrap" aria-hidden="true">
              <span class="ed-progress-count ed-mono">
                {{ formattedCurrent }} / {{ formattedTotal }}
              </span>
              <span class="ed-progress-track">
                <span
                  ref="progressFill"
                  class="ed-progress-fill"
                  style="transform: scaleX(0.06)"
                ></span>
              </span>
              <span class="ed-scroll-cue ed-mono">SCROLL →</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Horizontal scroll viewport & track -->
      <div ref="viewport" class="ed-hscroll-viewport">
        <ol ref="track" class="ed-hscroll-track">
          <li
            v-for="(project, idx) in filteredProjects"
            :key="project.id"
            class="ed-hcard"
          >
            <figure class="ed-hcard-media">
              <span class="ed-hcard-num ed-mono">{{ formatIndex(idx) }}</span>
              <img
                :src="project.image"
                :alt="`${project.title} application preview`"
                loading="lazy"
                class="ed-hcard-img"
              />
            </figure>

            <div class="ed-hcard-body">
              <p class="ed-hcard-kind ed-mono">{{ project.kind }}</p>

              <h3 class="ed-hcard-title ed-display">
                <a
                  v-if="project.href"
                  :href="project.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="ed-hcard-title-link ed-focus"
                >
                  {{ project.title }}
                </a>
                <span v-else>{{ project.title }}</span>
              </h3>

              <p class="ed-hcard-summary">{{ project.summary }}</p>

              <div class="ed-hcard-foot">
                <ul class="ed-hcard-stack" aria-label="Tech stack">
                  <li v-for="tech in project.stack" :key="tech" class="ed-stack-pill ed-mono">
                    {{ tech }}
                  </li>
                </ul>

                <div class="ed-hcard-action">
                  <a
                    v-if="project.href"
                    :href="project.href"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="ed-link"
                  >
                    {{ project.cta }}
                    <span class="ed-arrow ed-arrow-up" aria-hidden="true">↗</span>
                  </a>
                  <span v-else class="ed-private-note ed-mono">
                    Internal / Private
                  </span>
                </div>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ed-work {
  border-top: var(--rule-hair) solid var(--color-rule);
  background-color: var(--color-paper);
}

.ed-work-stage {
  padding-top: calc(var(--nav-offset, 6.5rem) + clamp(1.25rem, 3vw, 2.25rem));
  padding-bottom: clamp(2.25rem, 5vw, 3.75rem);
  overflow-x: clip;
}

.ed-work-top {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem 2rem;
  padding-bottom: 1.25rem;
  border-bottom: var(--rule-hair) solid var(--color-rule-strong);
}

@media (min-width: 48rem) {
  .ed-work-top {
    gap: 1.25rem 2rem;
    padding-bottom: 1.5rem;
  }
}

.ed-section-num {
  margin: 0;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  color: var(--color-accent);
}

.ed-section-title {
  margin: 0.35rem 0 0;
  font-size: clamp(1.65rem, 3vw, 2.45rem);
  font-weight: 500;
  line-height: 1.12;
  color: var(--color-ink);
}

.ed-work-controls {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.75rem;
  width: 100%;
  min-width: 0;
}

@media (min-width: 56rem) {
  .ed-work-controls {
    width: auto;
    align-items: flex-end;
    gap: 0.85rem;
  }
}

.ed-filters {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.45rem;
  width: 100%;
}

@media (min-width: 48rem) {
  .ed-filters {
    display: flex;
    flex-wrap: wrap;
    width: auto;
  }
}

.ed-filter-btn {
  min-height: 2.75rem;
  padding: 0.4rem 0.65rem;
  font-size: 0.72rem;
  letter-spacing: 0.02em;
  white-space: nowrap;
  text-align: center;
  background-color: transparent;
  color: var(--color-ink-muted);
  border: var(--rule-hair) solid var(--color-rule);
  border-radius: var(--radius-sharp);
  cursor: pointer;
  transition: background-color var(--dur-short) var(--ease-out),
    color var(--dur-short) var(--ease-out), border-color var(--dur-short) var(--ease-out);
}

@media (min-width: 48rem) {
  .ed-filter-btn {
    padding: 0.4rem 0.85rem;
    font-size: 0.74rem;
    letter-spacing: 0.04em;
  }
}

.ed-filter-btn:hover {
  color: var(--color-ink);
  border-color: var(--color-rule-strong);
}

.ed-filter-btn.is-active {
  background-color: var(--color-ink);
  color: var(--color-paper);
  border-color: var(--color-ink);
}

/* Progress readout */
.ed-progress-bar-wrap {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: var(--color-ink-muted);
}

.ed-progress-track {
  display: inline-block;
  width: 6.5rem;
  height: 2px;
  background-color: var(--color-rule);
  overflow: hidden;
}

.ed-progress-fill {
  display: block;
  width: 100%;
  height: 100%;
  background-color: var(--color-accent);
  transform-origin: left center;
}

.ed-scroll-cue {
  color: var(--color-accent);
}

/* Horizontal viewport & track */
.ed-hscroll-viewport {
  margin-top: 1.5rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

.ed-hscroll-viewport::-webkit-scrollbar {
  display: none;
}

@media (min-width: 48rem) {
  .ed-hscroll-viewport {
    margin-top: 1.75rem;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .ed-hscroll-viewport {
    overflow: hidden;
    scroll-snap-type: none;
  }
}

.ed-hscroll-track {
  list-style: none;
  margin: 0;
  padding: 0 max(var(--page-gutter), calc((100vw - var(--page-max)) / 2 + var(--page-gutter)));
  display: flex;
  flex-wrap: nowrap;
  gap: 1rem;
  width: max-content;
}

@media (min-width: 48rem) {
  .ed-hscroll-track {
    gap: 1.5rem;
  }
}

/* Editorial Exhibition Card */
.ed-hcard {
  flex: 0 0 auto;
  width: min(84vw, 21.5rem);
  display: flex;
  flex-direction: column;
  background-color: var(--color-paper);
  border: var(--rule-hair) solid var(--color-rule);
  border-radius: var(--radius-sharp);
  scroll-snap-align: start;
  transition: border-color var(--dur-short) var(--ease-out), transform var(--dur-short) var(--ease-out);
}

@media (prefers-reduced-motion: no-preference) {
  .ed-hcard:hover {
    border-color: var(--color-rule-strong);
    transform: translateY(-3px);
  }
}

@media (min-width: 768px) {
  .ed-hcard {
    width: clamp(22rem, 34vw, 28rem);
  }
}

.ed-hcard-media {
  position: relative;
  margin: 0;
  background-color: var(--color-paper-2);
  border-bottom: var(--rule-hair) solid var(--color-rule);
  aspect-ratio: 16 / 9;
  padding: 0.7rem;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

@media (min-width: 768px) {
  .ed-hcard-media {
    aspect-ratio: 16 / 10;
    padding: 1rem;
  }
}

.ed-hcard-num {
  position: absolute;
  top: 0.65rem;
  left: 0.75rem;
  z-index: 2;
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  padding: 0.15rem 0.45rem;
  background-color: var(--color-paper);
  border: var(--rule-hair) solid var(--color-rule);
  color: var(--color-accent);
}

.ed-hcard-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

@media (prefers-reduced-motion: no-preference) {
  .ed-hcard-img {
    transition: transform 420ms var(--ease-out);
  }

  .ed-hcard:hover .ed-hcard-img {
    transform: scale(1.03);
  }
}

.ed-hcard-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 1.15rem 1.25rem 1.25rem;
  min-width: 0;
}

.ed-hcard-kind {
  margin: 0;
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-accent);
}

.ed-hcard-title {
  margin: 0.45rem 0 0;
  font-size: 1.35rem;
  font-weight: 500;
  line-height: 1.2;
  color: var(--color-ink);
}

.ed-hcard-title-link {
  color: inherit;
  text-decoration: none;
  transition: color var(--dur-short) var(--ease-out);
}

.ed-hcard-title-link:hover {
  color: var(--color-accent);
}

.ed-hcard-summary {
  margin: 0.65rem 0 0;
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--color-ink-muted);
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.ed-hcard-foot {
  margin-top: auto;
  padding-top: 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.ed-hcard-stack {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.ed-stack-pill {
  font-size: 0.7rem;
  padding: 0.18rem 0.5rem;
  background-color: var(--color-paper-2);
  border: var(--rule-hair) solid var(--color-rule);
  color: var(--color-ink);
  border-radius: var(--radius-sharp);
}

.ed-hcard-action {
  padding-top: 0.5rem;
  border-top: var(--rule-hair) solid var(--color-rule);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.ed-private-note {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  font-size: 0.74rem;
  color: var(--color-ink-muted);
  letter-spacing: 0.04em;
}
</style>
