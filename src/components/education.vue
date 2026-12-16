<script>
import { useI18n } from "@/data/i18n";

export default {
  name: "EDUCATION",
  setup() {
    const { content } = useI18n();
    return { content };
  },
};
</script>

<template>
  <section id="education" tabindex="-1" class="ed-exp">
    <div class="ed-container">
      <div class="ed-section-grid">
        <div class="ed-margin-col" data-reveal style="--i: 0">
          <p class="ed-section-num ed-mono">{{ content.experience.sectionNum }}</p>
          <p class="ed-margin-note">{{ content.experience.marginNote }}</p>
        </div>

        <div class="ed-exp-content">
          <h2 class="ed-section-title ed-display" data-reveal="mask" style="--i: 1">
            {{ content.experience.title }}
          </h2>

          <!-- Career ledger -->
          <div class="ed-subgroup">
            <h3 class="ed-subgroup-label ed-mono" data-reveal>
              {{ content.experience.careerHeading }}
            </h3>
            <hr class="ed-rule ed-timeline-rule" data-reveal="rule" aria-hidden="true" />
            <ol class="ed-timeline">
              <li
                v-for="(item, idx) in content.experience.items"
                :key="`exp-${idx}`"
                class="ed-entry"
                data-reveal
                :style="{ '--i': Math.min(idx, 3) }"
              >
                <div class="ed-entry-meta">
                  <p class="ed-period ed-mono">{{ item.period }}</p>
                  <p class="ed-org">{{ item.org }}</p>
                  <p class="ed-loc">{{ item.location }}</p>
                </div>

                <div class="ed-entry-body">
                  <h4 class="ed-entry-title ed-display">{{ item.role }}</h4>
                  <p class="ed-entry-summary">{{ item.summary }}</p>
                  <ul class="ed-stack-list" :aria-label="content.experience.techAria">
                    <li v-for="tech in item.stack" :key="tech" class="ed-stack-tag ed-mono">
                      {{ tech }}
                    </li>
                  </ul>
                </div>
              </li>
            </ol>
          </div>

          <!-- Education ledger -->
          <div class="ed-subgroup ed-subgroup-edu">
            <h3 class="ed-subgroup-label ed-mono" data-reveal>
              {{ content.experience.educationHeading }}
            </h3>
            <hr class="ed-rule ed-timeline-rule" data-reveal="rule" aria-hidden="true" />
            <ol class="ed-timeline">
              <li
                v-for="(edu, idx) in content.experience.education"
                :key="`edu-${idx}`"
                class="ed-entry"
                data-reveal
                :style="{ '--i': idx }"
              >
                <div class="ed-entry-meta">
                  <p class="ed-period ed-mono">{{ edu.period }}</p>
                  <p class="ed-org">{{ edu.school }}</p>
                  <p class="ed-loc">{{ edu.location }}</p>
                </div>

                <div class="ed-entry-body">
                  <h4 class="ed-entry-title ed-display">{{ edu.degree }}</h4>
                  <p class="ed-entry-summary">{{ edu.details }}</p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ed-exp {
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

.ed-exp-content {
  min-width: 0;
}

.ed-section-title {
  margin: 0;
  font-size: clamp(1.65rem, 3vw, 2.45rem);
  font-weight: 500;
  line-height: 1.18;
  color: var(--color-ink);
}

.ed-subgroup {
  margin-top: 2.5rem;
}

.ed-subgroup-edu {
  margin-top: 3.5rem;
}

.ed-subgroup-label {
  margin: 0 0 0.75rem;
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  color: var(--color-ink-muted);
}

.ed-timeline-rule {
  margin: 0;
  border-top-color: var(--color-rule-strong);
}

.ed-timeline {
  list-style: none;
  margin: 0;
  padding: 0;
}

.ed-entry {
  display: grid;
  grid-template-columns: minmax(0, 14rem) minmax(0, 1fr);
  gap: 1.25rem 2.5rem;
  padding-block: 1.65rem;
  border-bottom: var(--rule-hair) solid var(--color-rule);
  align-items: start;
}

@media (max-width: 48rem) {
  .ed-entry {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.65rem;
  }
}

.ed-entry-meta {
  min-width: 0;
}

.ed-period {
  margin: 0;
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--color-accent);
}

.ed-org {
  margin: 0.35rem 0 0;
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-ink);
}

.ed-loc {
  margin: 0.15rem 0 0;
  font-size: 0.8125rem;
  color: var(--color-ink-muted);
}

.ed-entry-body {
  min-width: 0;
}

.ed-entry-title {
  margin: 0;
  font-size: clamp(1.2rem, 1.9vw, 1.45rem);
  font-weight: 500;
  line-height: 1.25;
  color: var(--color-ink);
}

.ed-entry-summary {
  margin: 0.6rem 0 0;
  font-size: 0.9375rem;
  line-height: 1.7;
  color: var(--color-ink-muted);
  max-width: 60ch;
}

.ed-stack-list {
  list-style: none;
  margin: 0.95rem 0 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.ed-stack-tag {
  font-size: 0.72rem;
  padding: 0.22rem 0.55rem;
  border: var(--rule-hair) solid var(--color-rule);
  background-color: var(--color-paper-2);
  color: var(--color-ink);
  border-radius: var(--radius-sharp);
}
</style>
