<script>
import { useI18n } from "@/data/i18n";

export default {
  name: "FOOTER",
  setup() {
    const { content, routes } = useI18n();
    return { content, routes };
  },
  data() {
    return {
      name: "",
      email: "",
      subject: "",
      message: "",
      isSubmitting: false,
      statusType: "",
      statusMessage: "",
      currentYear: new Date().getFullYear(),
    };
  },
  methods: {
    async sendEmail() {
      if (this.isSubmitting) return;
      this.isSubmitting = true;
      this.statusType = "";
      this.statusMessage = "";

      const formData = new FormData(this.$refs.form);
      formData.append(
        "access_key",
        process.env.VUE_APP_WEB3FORMS_ACCESS_KEY || "YOUR_ACCESS_KEY_HERE"
      );

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData,
        });
        const json = await response.json();

        if (response.status === 200) {
          this.statusType = "success";
          this.statusMessage = this.content.contact.form.success;
          this.name = "";
          this.email = "";
          this.subject = "";
          this.message = "";
        } else {
          this.statusType = "error";
          this.statusMessage = json.message || this.content.contact.form.errorFallback;
        }
      } catch (err) {
        console.error(err);
        this.statusType = "error";
        this.statusMessage = this.content.contact.form.networkError;
      } finally {
        this.isSubmitting = false;
      }
    },
  },
};
</script>

<template>
  <footer id="contact" tabindex="-1" class="ed-footer">
    <!-- 06 — CONTACT -->
    <div class="ed-contact-band">
      <div class="ed-container">
        <div class="ed-section-grid">
          <div class="ed-margin-col" data-reveal style="--i: 0">
            <p class="ed-section-num ed-mono">{{ content.contact.sectionNum }}</p>
            <p class="ed-margin-note">{{ content.contact.marginNote }}</p>
          </div>

          <div class="ed-contact-content">
            <h2 class="ed-section-title ed-display" data-reveal="mask" style="--i: 1">
              {{ content.contact.title }}
            </h2>

            <hr class="ed-rule ed-contact-rule" data-reveal="rule" style="--i: 1" aria-hidden="true" />

            <div class="ed-contact-grid" data-reveal style="--i: 2">
              <!-- Inline Web3Forms email form -->
              <form ref="form" @submit.prevent="sendEmail" class="ed-form">
                <div class="ed-form-row">
                  <div class="ed-field">
                    <label for="contact-name" class="ed-label ed-mono">
                      {{ content.contact.form.nameLabel }}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      v-model="name"
                      type="text"
                      autocomplete="name"
                      :placeholder="content.contact.form.namePlaceholder"
                      class="ed-input ed-focus"
                      required
                    />
                  </div>
                  <div class="ed-field">
                    <label for="contact-email" class="ed-label ed-mono">
                      {{ content.contact.form.emailLabel }}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      v-model="email"
                      type="email"
                      autocomplete="email"
                      :placeholder="content.contact.form.emailPlaceholder"
                      class="ed-input ed-focus"
                      required
                    />
                  </div>
                </div>

                <div class="ed-field">
                  <label for="contact-subject" class="ed-label ed-mono">
                    {{ content.contact.form.subjectLabel }}
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    v-model="subject"
                    type="text"
                    :placeholder="content.contact.form.subjectPlaceholder"
                    class="ed-input ed-focus"
                    required
                  />
                </div>

                <div class="ed-field">
                  <label for="contact-message" class="ed-label ed-mono">
                    {{ content.contact.form.messageLabel }}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    v-model="message"
                    rows="4"
                    :placeholder="content.contact.form.messagePlaceholder"
                    class="ed-textarea ed-focus"
                    required
                  ></textarea>
                </div>

                <div class="ed-form-actions">
                  <button
                    type="submit"
                    class="ed-btn-primary"
                    :disabled="isSubmitting"
                  >
                    {{ isSubmitting ? content.contact.form.submitting : content.contact.form.submit }}
                    <span v-if="!isSubmitting" class="ed-arrow" aria-hidden="true">→</span>
                  </button>

                  <p
                    v-if="statusMessage"
                    role="status"
                    aria-live="polite"
                    class="ed-status"
                    :class="statusType === 'error' ? 'is-error' : 'is-success'"
                  >
                    {{ statusMessage }}
                  </p>
                </div>
              </form>

              <!-- Direct channels -->
              <aside class="ed-direct">
                <dl class="ed-direct-list">
                  <div class="ed-direct-item">
                    <dt class="ed-mono">{{ content.contact.direct.email }}</dt>
                    <dd>
                      <a :href="routes.external.emailHref" class="ed-direct-link ed-focus">
                        {{ routes.external.email }}
                      </a>
                    </dd>
                  </div>
                  <div class="ed-direct-item">
                    <dt class="ed-mono">{{ content.contact.direct.phone }}</dt>
                    <dd>
                      <a :href="routes.external.phoneHref" class="ed-direct-link ed-focus">
                        {{ routes.external.phoneDisplay }}
                      </a>
                    </dd>
                  </div>
                  <div class="ed-direct-item">
                    <dt class="ed-mono">{{ content.contact.direct.location }}</dt>
                    <dd>{{ content.contact.direct.locationValue }}</dd>
                  </div>
                  <div class="ed-direct-item">
                    <dt class="ed-mono">{{ content.contact.direct.quickActions }}</dt>
                    <dd class="ed-quick-links">
                      <a
                        :href="routes.external.cv"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="ed-direct-link ed-focus"
                      >
                        {{ content.contact.direct.downloadCv }} ↗
                      </a>
                      <a
                        :href="routes.external.calendar"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="ed-direct-link ed-focus"
                      >
                        {{ content.contact.direct.bookMeeting }} ↗
                      </a>
                    </dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Ft1 Mast-headed Footer -->
    <div class="ed-colophon">
      <div class="ed-container">
        <hr class="ed-rule-double" aria-hidden="true" />
        <div class="ed-mast-footer">
          <div class="ed-mast-brand">
            <p class="ed-mast-wordmark ed-display">{{ content.contact.footer.wordmark }}</p>
            <p class="ed-mast-tagline">{{ content.contact.footer.tagline }}</p>
          </div>

          <div class="ed-mast-meta">
            <ul class="ed-footer-links" :aria-label="content.contact.footer.socialsAria">
              <li v-for="social in routes.socials" :key="social.label">
                <a
                  :href="social.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="ed-footer-link ed-focus"
                >
                  {{ social.label }} ↗
                </a>
              </li>
            </ul>
            <p class="ed-copyright ed-mono">
              © {{ currentYear }} {{ content.contact.footer.wordmark }}. {{ content.contact.footer.rights }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.ed-footer {
  background-color: var(--color-paper-2);
  color: var(--color-ink);
  border-top: var(--rule-hair) solid var(--color-rule);
}

.ed-contact-band {
  padding-block: clamp(3.5rem, 7vw, 6rem);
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

.ed-contact-content {
  min-width: 0;
}

.ed-section-title {
  margin: 0;
  font-size: clamp(1.65rem, 3vw, 2.45rem);
  font-weight: 500;
  line-height: 1.18;
  color: var(--color-ink);
  max-width: 26ch;
}

.ed-contact-rule {
  margin: 2rem 0 0;
  border-top-color: var(--color-rule-strong);
}

.ed-contact-grid {
  margin-top: 2rem;
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: clamp(2rem, 4vw, 3.5rem);
  align-items: start;
}

@media (max-width: 54rem) {
  .ed-contact-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

.ed-form {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
  min-width: 0;
}

.ed-form-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

@media (max-width: 34rem) {
  .ed-form-row {
    grid-template-columns: minmax(0, 1fr);
  }
}

.ed-field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  min-width: 0;
}

.ed-label {
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  color: var(--color-ink-muted);
}

.ed-input,
.ed-textarea {
  width: 100%;
  padding: 0.75rem 0.9rem;
  font-family: var(--font-body);
  font-size: 0.9375rem;
  color: var(--color-ink);
  background-color: var(--color-paper);
  border: var(--rule-hair) solid var(--color-rule);
  border-radius: var(--radius-sharp);
  transition: border-color 160ms var(--ease-editorial);
}

.ed-input:focus,
.ed-textarea:focus {
  border-color: var(--color-ink);
  outline: none;
}

.ed-textarea {
  resize: vertical;
  min-height: 7.5rem;
}

.ed-form-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  margin-top: 0.25rem;
}

.ed-btn-primary:disabled {
  opacity: 0.65;
  cursor: wait;
}

.ed-status {
  margin: 0;
  font-size: 0.875rem;
  font-weight: 500;
}

.ed-status.is-success {
  color: var(--color-ink);
}

.ed-status.is-error {
  color: var(--color-accent);
}

/* Direct contact sidebar */
.ed-direct {
  padding-inline-start: clamp(0rem, 3vw, 2rem);
  border-inline-start: var(--rule-hair) solid var(--color-rule);
}

@media (max-width: 54rem) {
  .ed-direct {
    padding-inline-start: 0;
    border-inline-start: 0;
    padding-top: 1.5rem;
    border-top: var(--rule-hair) solid var(--color-rule);
  }
}

.ed-direct-list {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.ed-direct-item dt {
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  color: var(--color-ink-muted);
}

.ed-direct-item dd {
  margin: 0.3rem 0 0;
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--color-ink);
}

.ed-quick-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.25rem;
}

.ed-direct-link {
  color: var(--color-ink);
  text-decoration: underline;
  text-decoration-color: var(--color-rule-strong);
  text-underline-offset: 0.25em;
  transition: color 160ms var(--ease-editorial), text-decoration-color 160ms var(--ease-editorial);
}

.ed-direct-link:hover {
  color: var(--color-accent);
  text-decoration-color: var(--color-accent);
}

/* Ft1 Mast-headed Footer */
.ed-colophon {
  background-color: var(--color-paper);
  padding-bottom: clamp(2.5rem, 5vw, 3.5rem);
}

.ed-mast-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem 2.5rem;
  padding-top: 2rem;
}

.ed-mast-wordmark {
  margin: 0;
  font-size: clamp(1.5rem, 2.8vw, 2.2rem);
  font-weight: 500;
  line-height: 1.1;
  color: var(--color-ink);
}

.ed-mast-tagline {
  margin: 0.45rem 0 0;
  font-size: 0.875rem;
  color: var(--color-ink-muted);
}

.ed-mast-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
}

@media (min-width: 48rem) {
  .ed-mast-meta {
    align-items: flex-end;
  }
}

.ed-footer-links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.25rem;
}

.ed-footer-link {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  font-size: 0.875rem;
  font-weight: 500;
  white-space: nowrap;
  color: var(--color-ink);
  text-decoration: none;
  transition: color 160ms var(--ease-editorial);
}

.ed-footer-link:hover {
  color: var(--color-accent);
}

.ed-copyright {
  margin: 0;
  font-size: 0.72rem;
  color: var(--color-ink-muted);
}
</style>
