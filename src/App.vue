<template>
  <router-view />
</template>

<style>
:root {
  --app-bg:
    radial-gradient(circle at top left, rgba(255, 175, 92, 0.24), transparent 34%),
    radial-gradient(circle at bottom right, rgba(50, 117, 255, 0.16), transparent 28%),
    linear-gradient(145deg, #f9f4eb 0%, #f2f6fb 52%, #eef4f7 100%);
  --app-surface: rgba(255, 255, 255, 0.78);
  --app-surface-strong: rgba(255, 255, 255, 0.92);
  --app-border: rgba(30, 47, 72, 0.1);
  --app-text: #142033;
  --app-muted: #5a6780;
  --app-brand: #d96b22;
  --app-brand-soft: rgba(217, 107, 34, 0.12);
  --app-shadow: 0 22px 60px rgba(21, 34, 55, 0.12);
}

body {
  margin: 0;
  font-family: 'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', sans-serif;
  color: var(--app-text);
  background: var(--app-bg);
}

body.body--dark {
  --app-bg:
    radial-gradient(circle at top left, rgba(255, 137, 43, 0.12), transparent 34%),
    radial-gradient(circle at bottom right, rgba(61, 119, 255, 0.16), transparent 28%),
    linear-gradient(145deg, #12161f 0%, #101923 52%, #0a121a 100%);
  --app-surface: rgba(16, 24, 34, 0.78);
  --app-surface-strong: rgba(18, 26, 36, 0.92);
  --app-border: rgba(255, 255, 255, 0.1);
  --app-text: #f2f5fb;
  --app-muted: #b7c1d5;
  --app-brand: #ff9e55;
  --app-brand-soft: rgba(255, 158, 85, 0.16);
  --app-shadow: 0 26px 60px rgba(0, 0, 0, 0.4);
}

body,
#app {
  min-height: 100vh;
}

a {
  color: inherit;
  text-decoration: none;
}

.app-shell {
  min-height: 100vh;
  background: var(--app-bg);
}

.surface-card {
  background: var(--app-surface);
  border: 1px solid var(--app-border);
  box-shadow: var(--app-shadow);
  backdrop-filter: blur(18px);
}

.surface-card-strong {
  background: var(--app-surface-strong);
  border: 1px solid var(--app-border);
  box-shadow: var(--app-shadow);
  backdrop-filter: blur(18px);
}

.section-heading {
  font-size: 1.4rem;
  font-weight: 700;
  letter-spacing: 0.01em;
}

.section-caption {
  color: var(--app-muted);
}

.page-shell {
  padding: 24px;
}

.page-grid {
  display: grid;
  gap: 24px;
}

.soft-chip {
  background: var(--app-brand-soft);
  color: var(--app-brand);
  border: 1px solid transparent;
}

.accent-text {
  color: var(--app-brand);
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

@media (max-width: 767px) {
  .page-shell {
    padding: 16px;
  }
}
</style>
