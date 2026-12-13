<script>
export default {
  name: "EDUCATION",
  data() {
    return {
      experiences: [
        {
          period: "2026 — Present",
          role: "Software Developer (Fullstack)",
          org: "Xtremax",
          location: "Bandung, West Java",
          summary:
            "Designing, building, testing, and deploying full-stack software features, resolving production issues, and driving application performance optimization and infrastructure testing.",
          stack: ["Next.js", "Node.js", "Go", "Supabase", "AWS"],
        },
        {
          period: "2025 — 2026",
          role: "IT DevOps & Security Manager",
          org: "IDE Asia",
          location: "Bandung, West Java",
          summary:
            "Managed engineering resources, oversaw project readiness for delivery teams, resolved critical production incidents, and owned infrastructure security and observability.",
          stack: ["Jenkins", "GitHub", "OpenSearch", "Logstash", "Grafana"],
        },
        {
          period: "2024 — 2025",
          role: "Assistant Vice President of Engineering",
          org: "PLABS.ID",
          location: "Bandung, West Java",
          summary:
            "Led engineering manpower allocation, ensured technical readiness across client projects, and stepped in to resolve complex architectural and production issues.",
          stack: ["Kubernetes", "Go", "Node.js", "Docker", "Terraform"],
        },
        {
          period: "2021 — 2024",
          role: "Senior Software Engineer",
          org: "PLABS.ID",
          location: "Bandung, West Java",
          summary:
            "Specialized in Backend and DevOps engineering — building scalable services, tuning performance, managing CI/CD pipelines, and partnering with cross-functional teams.",
          stack: ["Go", "Node.js", "Vue.js", "NGINX"],
        },
        {
          period: "2022",
          role: "DevOps Trainer",
          org: "Sanbercode",
          location: "Bandung, West Java",
          summary:
            "Taught aspiring engineers DevOps fundamentals, covering the DevOps career path, NGINX configuration, and practical Docker workflows.",
          stack: ["NGINX", "Docker"],
        },
      ],
      education: [
        {
          period: "2017 — 2021",
          degree: "BSc in Physics",
          school: "Padjadjaran University",
          location: "Jatinangor, West Java",
          details:
            "GPA 3.36. Thesis: “Eigenvalue Calculation Based on Hamiltonian Matrix using Block Matrix Technique: Case Study on Graphene.”",
        },
        {
          period: "2014 — 2017",
          degree: "Mathematics & Natural Sciences (MIPA 1)",
          school: "SMA Negeri 20 Bandung",
          location: "Bandung, West Java",
          details: "Ranked 13th across the graduating class (National Exam score: 33.00).",
        },
      ],
    };
  },
};
</script>

<template>
  <section id="education" tabindex="-1" class="ed-exp">
    <div class="ed-container">
      <div class="ed-section-grid">
        <div class="ed-margin-col" data-reveal style="--i: 0">
          <p class="ed-section-num ed-mono">03 — EXPERIENCE</p>
          <p class="ed-margin-note">
            Career progression across hands-on engineering, DevOps management, and academic foundations.
          </p>
        </div>

        <div class="ed-exp-content">
          <h2 class="ed-section-title ed-display" data-reveal style="--i: 1">
            Career &amp; Education
          </h2>

          <!-- Career ledger -->
          <div class="ed-subgroup">
            <h3 class="ed-subgroup-label ed-mono" data-reveal>CAREER HISTORY</h3>
            <ol class="ed-timeline">
              <li
                v-for="(item, idx) in experiences"
                :key="`${item.period}-${item.role}`"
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
                  <ul class="ed-stack-list" aria-label="Technologies used">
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
            <h3 class="ed-subgroup-label ed-mono" data-reveal>EDUCATION</h3>
            <ol class="ed-timeline">
              <li
                v-for="(edu, idx) in education"
                :key="edu.degree"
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

.ed-timeline {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: var(--rule-hair) solid var(--color-rule-strong);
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
