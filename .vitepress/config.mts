import { defineConfig } from "vitepress";

export default defineConfig({
  title: "GitSentry",
  description:
    "A config-driven git hook runner for Node.js",
  outDir: "./build",
  head: [
    [
      "meta",
      {
        name: "keywords",
        content:
          "git hooks, pre-commit, pre-push, husky alternative, nodejs, automation",
      },
    ],
    ["meta", { name: "author", content: "Sandip Ghimire" }],
  ],
  themeConfig: {
    logo: "/logo.svg",
    nav: [
      { text: "Home", link: "/" },
      { text: "Guide", link: "/docs/getting-started" },
    ],
    sidebar: [
      {
        text: "Introduction",
        items: [
          { text: "What is GitSentry?", link: "/docs/introduction" },
          {
            text: "Getting Started",
            link: "/docs/getting-started",
          },
        ],
      },
      {
        text: "Configuration",
        items: [
          { text: "The .gitsentryrc File", link: "/docs/configuration" },
          {
            text: "Hook Options",
            link: "/docs/hook-options",
          },
        ],
      },
      {
        text: "Reference",
        items: [
          { text: "CLI Commands", link: "/docs/cli-commands" },
        ],
      },
    ],
    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/SandipGhimire/Git-Sentry",
      },
    ],
    footer: {
      message: "Released under the MIT License.",
      copyright: "Copyright © 2024-present Sandip Ghimire",
    },
    search: {
      provider: "local",
    },
  },
});

