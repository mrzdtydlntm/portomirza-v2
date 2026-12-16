<script>
import { useI18n } from "@/data/i18n";

export default {
  name: "SKILL",
  setup() {
    const { content } = useI18n();
    return { content };
  },
};
</script>

<template>
  <section id="skills" tabindex="-1" class="ed-skills">
    <div class="ed-container">
      <div class="ed-section-grid">
        <div class="ed-margin-col" data-reveal style="--i: 0">
          <p class="ed-section-num ed-mono">{{ content.skills.sectionNum }}</p>
          <p class="ed-margin-note">{{ content.skills.marginNote }}</p>
        </div>

        <div class="ed-skills-content">
          <h2 class="ed-section-title ed-display" data-reveal="mask" style="--i: 1">
            {{ content.skills.title }}
          </h2>

          <hr class="ed-rule ed-spec-rule" data-reveal="rule" style="--i: 1" aria-hidden="true" />

          <!-- F3 Tabular spec sheet -->
          <div class="ed-spec-table">
            <div
              v-for="(group, idx) in content.skills.groups"
              :key="idx"
              class="ed-spec-row"
              data-reveal
              :style="{ '--i': idx }"
            >
              <div class="ed-spec-head">
                <h3 class="ed-spec-cat ed-display">{{ group.category }}</h3>
                <p class="ed-spec-note">{{ group.note }}</p>
              </div>
              <ul class="ed-spec-items">
                <li v-for="item in group.items" :key="item" class="ed-spec-chip ed-mono">
                  {{ item }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ed-skills {
  padding-block: clamp(3.5rem, 7vw, 6rem);
  background-color: var(--color-paper-2);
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

.ed-skills-content {
  min-width: 0;
}

.ed-section-title {
  margin: 0;
  font-size: clamp(1.65rem, 3vw, 2.45rem);
  font-weight: 500;
  line-height: 1.18;
  color: var(--color-ink);
}

.ed-spec-rule {
  margin: 2.25rem 0 0;
  border-top-color: var(--color-rule-strong);
}

.ed-spec-table {
  margin: 0;
}

.ed-spec-row {
  display: grid;
  grid-template-columns: minmax(0, 15rem) minmax(0, 1fr);
  gap: 1rem 2.5rem;
  padding-block: 1.45rem;
  border-bottom: var(--rule-hair) solid var(--color-rule);
  align-items: start;
}

@media (max-width: 48rem) {
  .ed-spec-row {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.75rem;
  }
}

.ed-spec-cat {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 500;
  line-height: 1.25;
  color: var(--color-ink);
}

.ed-spec-note {
  margin: 0.3rem 0 0;
  font-size: 0.8125rem;
  line-height: 1.5;
  color: var(--color-ink-muted);
}

.ed-spec-items {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.ed-spec-chip {
  font-size: 0.78rem;
  padding: 0.35rem 0.7rem;
  background-color: var(--color-paper);
  border: var(--rule-hair) solid var(--color-rule);
  color: var(--color-ink);
  border-radius: var(--radius-sharp);
  transition: border-color var(--dur-short) var(--ease-out),
    background-color var(--dur-short) var(--ease-out);
}

.ed-spec-chip:hover {
  border-color: var(--color-rule-strong);
  background-color: var(--color-paper-2);
}
</style>
