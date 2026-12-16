<script>
import { useI18n } from "@/data/i18n";

export default {
  name: "SERVICE",
  setup() {
    const { content } = useI18n();
    return { content };
  },
};
</script>

<template>
  <section id="services" tabindex="-1" class="ed-roles">
    <div class="ed-container">
      <div class="ed-section-grid">
        <div class="ed-margin-col" data-reveal style="--i: 0">
          <p class="ed-section-num ed-mono">{{ content.roles.sectionNum }}</p>
          <p class="ed-margin-note">{{ content.roles.marginNote }}</p>
        </div>

        <div class="ed-roles-content">
          <h2 class="ed-section-title ed-display" data-reveal="mask" style="--i: 1">
            {{ content.roles.title }}
          </h2>

          <hr class="ed-rule ed-list-rule" data-reveal="rule" style="--i: 1" aria-hidden="true" />

          <ol class="ed-role-list">
            <li
              v-for="(role, idx) in content.roles.items"
              :key="role.num"
              class="ed-role-row"
              data-reveal
              :style="{ '--i': idx }"
            >
              <div class="ed-role-head">
                <span class="ed-role-num ed-mono">{{ role.num }}</span>
                <h3 class="ed-role-title ed-display">{{ role.title }}</h3>
              </div>

              <div class="ed-role-detail">
                <p class="ed-role-summary">{{ role.summary }}</p>
                <ul class="ed-tag-list" :aria-label="content.roles.focusAria">
                  <li v-for="tag in role.tags" :key="tag" class="ed-tag ed-mono">
                    {{ tag }}
                  </li>
                </ul>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ed-roles {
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

.ed-roles-content {
  min-width: 0;
}

.ed-section-title {
  margin: 0;
  font-size: clamp(1.65rem, 3vw, 2.45rem);
  font-weight: 500;
  line-height: 1.18;
  color: var(--color-ink);
  max-width: 24ch;
}

.ed-list-rule {
  margin: 2.5rem 0 0;
  border-top-color: var(--color-rule-strong);
}

.ed-role-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.ed-role-row {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 1.5rem 2.5rem;
  padding-block: 1.75rem;
  border-bottom: var(--rule-hair) solid var(--color-rule);
  align-items: start;
}

@media (max-width: 48rem) {
  .ed-role-row {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.85rem;
  }
}

.ed-role-head {
  display: flex;
  align-items: baseline;
  gap: 0.9rem;
  min-width: 0;
}

.ed-role-num {
  font-size: 0.75rem;
  color: var(--color-accent);
  flex-shrink: 0;
}

.ed-role-title {
  margin: 0;
  font-size: clamp(1.25rem, 2vw, 1.55rem);
  font-weight: 500;
  line-height: 1.25;
  color: var(--color-ink);
}

.ed-role-detail {
  min-width: 0;
}

.ed-role-summary {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.7;
  color: var(--color-ink-muted);
}

.ed-tag-list {
  list-style: none;
  margin: 1rem 0 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.ed-tag {
  font-size: 0.72rem;
  padding: 0.25rem 0.6rem;
  border: var(--rule-hair) solid var(--color-rule);
  background-color: var(--color-paper);
  color: var(--color-ink);
  border-radius: var(--radius-sharp);
}
</style>
