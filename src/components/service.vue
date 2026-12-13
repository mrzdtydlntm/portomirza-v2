<script>
export default {
  name: "SERVICE",
  data() {
    return {
      roles: [
        {
          num: "01",
          title: "Fullstack Engineering",
          summary:
            "Building end-to-end web applications — pairing scalable Go and Node.js backends with responsive Next.js and Vue.js frontends. I focus closely on performance across the full stack, from database query tuning and API throughput to fast, reliable client-side rendering.",
          tags: ["Go", "Node.js", "Next.js", "Vue.js", "Performance"],
        },
        {
          num: "02",
          title: "DevOps & Cloud Infrastructure",
          summary:
            "Automating reliable delivery pipelines and cloud environments — from NGINX and Docker containers to Kubernetes orchestration, Terraform IaC, and security-first operations.",
          tags: ["Docker", "Kubernetes", "Terraform", "CI/CD & Security"],
        },
        {
          num: "03",
          title: "System Analysis & Leadership",
          summary:
            "Translating business goals into clear architectural blueprints, choosing pragmatic tech stacks, balancing cloud infrastructure budgets, and guiding engineering teams to ship.",
          tags: ["System Architecture", "Tech Stack", "Cost Optimization", "Team Delivery"],
        },
      ],
    };
  },
};
</script>

<template>
  <section id="services" tabindex="-1" class="ed-roles">
    <div class="ed-container">
      <div class="ed-section-grid">
        <div class="ed-margin-col" data-reveal style="--i: 0">
          <p class="ed-section-num ed-mono">02 — ROLES</p>
          <p class="ed-margin-note">
            Three disciplines I move between across hands-on builds and team leadership.
          </p>
        </div>

        <div class="ed-roles-content">
          <h2 class="ed-section-title ed-display" data-reveal style="--i: 1">
            Where I add the most leverage in a team.
          </h2>

          <ol class="ed-role-list">
            <li
              v-for="(role, idx) in roles"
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
                <ul class="ed-tag-list" aria-label="Focus areas">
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

.ed-role-list {
  list-style: none;
  margin: 2.5rem 0 0;
  padding: 0;
  border-top: var(--rule-hair) solid var(--color-rule-strong);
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
