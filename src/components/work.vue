<script>
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useI18n } from "@/data/i18n";

gsap.registerPlugin(ScrollTrigger);

const WORK_IMAGES = {
  "milikirumah.png": require("@/assets/images/work/milikirumah.png"),
  "bearbudget.png": require("@/assets/images/work/bearbudget.png"),
  "rallyrank.png": require("@/assets/images/work/rallyrank.png"),
  "allobank.png": require("@/assets/images/work/allobank.png"),
  "habitat.png": require("@/assets/images/work/habitat.png"),
  "carrol.png": require("@/assets/images/work/carrol.png"),
  "katahukum.png": require("@/assets/images/work/katahukum.png"),
  "eclip.png": require("@/assets/images/work/eclip.png"),
  "jica.png": require("@/assets/images/work/jica.png"),
  "emx.png": require("@/assets/images/work/emx.png"),
  "spiffify.png": require("@/assets/images/work/spiffify.png"),
  "icdr.png": require("@/assets/images/work/icdr.png"),
  "avivid.png": require("@/assets/images/work/avivid.png"),
  "crystalsea.png": require("@/assets/images/work/crystalsea.png"),
  "singgalang.png": require("@/assets/images/work/singgalang.png"),
  "faxtor.png": require("@/assets/images/work/faxtor.png"),
  "mastermine.png": require("@/assets/images/work/mastermine.png"),
  "ubs.png": require("@/assets/images/work/ubs.png"),
  "teraa.png": require("@/assets/images/work/teraa.png"),
  "kifisika.png": require("@/assets/images/work/kifisika.png"),
};

export default {
  name: "WORK",
  setup() {
    const { locale, content } = useI18n();
    return { locale, content };
  },
  data() {
    return {
      activeFilter: "all",
      activeIndex: 0,
    };
  },
  computed: {
    projects() {
      return this.content.work.projects;
    },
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
  watch: {
    locale() {
      this.$nextTick(() => {
        ScrollTrigger.refresh();
      });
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
    resolveImage(file) {
      return WORK_IMAGES[file] || "";
    },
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
    onMobileSwipe() {
      const viewport = this.$refs.viewport;
      if (!viewport) return;
      const maxScroll = viewport.scrollWidth - viewport.clientWidth;
      if (maxScroll <= 0) return;
      const progress = Math.min(1, Math.max(0, viewport.scrollLeft / maxScroll));
      this.setProgressVisual(progress);
      const total = this.filteredProjects.length;
      const nextIdx = Math.min(total - 1, Math.floor(progress * total));
      if (nextIdx !== this.activeIndex) {
        this.activeIndex = nextIdx;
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

      this._mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const getScrollAmount = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
        if (getScrollAmount() <= 4) {
          this.setProgressVisual(1);
          return;
        }

        const total = this.filteredProjects.length;
        this.setProgressVisual(0);

        gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => `+=${getScrollAmount()}`,
            pin: true,
            scrub: 1,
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
            <p class="ed-section-num ed-mono">{{ content.work.sectionNum }}</p>
            <h2 class="ed-section-title ed-display">{{ content.work.title }}</h2>
          </div>

          <div class="ed-work-controls">
            <div class="ed-filters" role="group" :aria-label="content.work.filterAria">
              <button
                v-for="f in content.work.filters"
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
              <span class="ed-scroll-cue ed-scroll-cue-desktop ed-mono">{{ content.work.scrollCue }}</span>
              <span class="ed-scroll-cue ed-scroll-cue-mobile ed-mono">{{ content.work.swipeCue }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Horizontal scroll viewport & track -->
      <div ref="viewport" class="ed-hscroll-viewport" @scroll.passive="onMobileSwipe">
        <ol ref="track" class="ed-hscroll-track">
          <li
            v-for="(project, idx) in filteredProjects"
            :key="project.id"
            class="ed-hcard"
          >
            <figure class="ed-hcard-media">
              <span class="ed-hcard-num ed-mono">{{ formatIndex(idx) }}</span>
              <img
                :src="resolveImage(project.image)"
                :alt="`${project.title} ${content.work.previewAltSuffix}`"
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
                <ul class="ed-hcard-stack" :aria-label="content.work.stackAria">
                  <li v-for="tech in project.stack" :key="tech" class="ed-stack-pill ed-mono">
                    {{ tech }}
                  </li>
                </ul>

                <div class="ed-hcard-action">
                  <template v-if="project.href">
                    <a
                      :href="project.href"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="ed-link"
                    >
                      {{ project.cta }}
                      <span class="ed-arrow ed-arrow-up" aria-hidden="true">↗</span>
                    </a>
                    <a
                      v-if="project.secondaryHref"
                      :href="project.secondaryHref"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="ed-link"
                    >
                      {{ project.secondaryCta }}
                      <span class="ed-arrow ed-arrow-up" aria-hidden="true">↗</span>
                    </a>
                  </template>
                  <span v-else class="ed-private-note ed-mono">
                    {{ content.work.privateLabel }}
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

.ed-scroll-cue-desktop {
  display: none;
}

@media (min-width: 768px) and (prefers-reduced-motion: no-preference) {
  .ed-scroll-cue-desktop {
    display: inline;
  }

  .ed-scroll-cue-mobile {
    display: none;
  }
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

@media (min-width: 768px) and (prefers-reduced-motion: no-preference) {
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
  transition: border-color var(--dur-short) var(--ease-out),
    transform var(--dur-short) var(--ease-out);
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
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem 1.25rem;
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
