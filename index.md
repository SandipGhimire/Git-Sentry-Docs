---
layout: home
title: GitSentry
hero:
  name: GitSentry
  text: Config-Driven Git Hook Runner
  tagline: A lightweight, simple, and powerful tool to manage and run Git hooks using a central configuration file.
  actions:
    - theme: brand
      text: Get Started
      link: /docs/getting-started
    - theme: alt
      text: View on GitHub
      link: https://github.com/SandipGhimire/Git-Sentry
features:
  - icon: ⚙️
    title: Config Driven
    details: Manage all your Git hooks in a single `.gitsentryrc` JSON file.
  - icon: ⚡
    title: Fast & Parallel
    details: Run multiple commands in parallel to speed up your development workflow.
  - icon: 🌿
    title: Branch Filtering
    details: Execute specific hooks only on certain branches (e.g., only on `main`).
  - icon: 🛡️
    title: Fail Fast
    details: Automatically stop execution if any command fails, preventing bad commits.
  - icon: 📢
    title: Verbose Logging
    details: Get detailed insights into hook execution with clean, formatted output.
  - icon: 🚀
    title: Easy Setup
    details: One-command initialization to set up all your Git hooks instantly.
---

<style>
:root {
  --vp-home-hero-name-color: transparent;
  --vp-home-hero-name-background: -webkit-linear-gradient(120deg, #bd34fe 30%, #41d1ff);
}

.VPHero .text {
  font-size: 2rem !important;
}
</style>

## Quick Start

```bash
npx git-sentry init
```

Add your commands to `.gitsentryrc`:

```json
{
  "hooks": {
    "pre-commit": {
      "commands": ["npm run lint", "npm test"],
      "options": {
        "parallel": true
      }
    }
  }
}
```
