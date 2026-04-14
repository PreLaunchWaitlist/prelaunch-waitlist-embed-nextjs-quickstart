# Contributing to quickstart-embed

Thank you for your interest in improving this project! This quickstart is maintained by the [PreLaunch Waitlist](https://prelaunchwaitlist.com) team and welcomes contributions from the community.

---

## Ways to contribute

- **Bug reports** — something broken in the example? Open an issue.
- **Platform guides** — added the embed to Astro, SvelteKit, Remix, or another framework? Share it!
- **Copy / UX improvements** — clearer comments, better README sections, accessibility fixes.
- **Translations** — the landing page in another language.

---

## Before you open a PR

1. Check [open issues](https://github.com/PreLaunchWaitlist/quickstart-embed/issues) to see if someone else is already working on it.
2. For non-trivial changes, **open an issue first** to discuss the approach — this saves everyone time.
3. Keep changes focused. One PR per concern makes review much faster.

---

## Local setup

### Prerequisites

- [Node.js](https://nodejs.org/) ≥ 24 (`nvm use` if you have nvm)
- `npm` ≥ 10

### Get running

```bash
git clone https://github.com/PreLaunchWaitlist/quickstart-embed.git
cd quickstart-embed
npm install

# Start the Eleventy dev server
npm run dev
# → open http://localhost:8080

# Or just open index.html directly in your browser (no install needed)
```

### Lint

```bash
npm run lint
```

ESLint must pass before submitting a PR.

---

## Developer Certificate of Origin (DCO)

To ensure that all contributions are legally cleared, we use the [Developer Certificate of Origin (DCO)](https://developercertificate.org/). This is a lightweight way for contributors to certify that they have the right to submit the code.

To comply, simply add a `Signed-off-by` line to your commit messages. You can do this automatically with the `-s` flag:

```bash
git commit -s -m "Your descriptive commit message"
```

By signing your commits, you certify the following:

> By making a contribution to this project, I certify that:
> (a) The contribution was created in whole or in part by me and I have the right to submit it under the open source license indicated in the file; or
> (b) The contribution is based upon previous work that, to the best of my knowledge, is covered under an appropriate open source license and I have the right under that license to submit that work with modifications, whether created in whole or in part by me, under the same open source license (unless I am permitted to submit under a different license), as indicated in the file; or
> (c) The contribution was provided directly to me by some other person who certified (a), (b) or (c) and I have not modified it.
> (d) I understand and agree that this project and the contribution are public and that a record of the contribution (including all personal information I submit with it, including my sign-off) is maintained indefinitely and may be redistributed consistent with this project or the open source license(s) involved.

---

## Pull Request checklist

- [ ] `npm run lint` passes with no errors
- [ ] `npm run build` completes successfully (`_site/` generated)
- [ ] `index.html` opens in a browser without console errors
- [ ] Changes are limited to the stated scope
- [ ] Commit messages are clear and descriptive

---

## Coding style

- **HTML/Nunjucks** — keep Tailwind classes in a consistent order (layout → spacing → typography → colour → interactive). Avoid inline styles.
- **JavaScript** — ESLint enforces the rules. Prefer `const` over `let`, descriptive variable names, and explicit `onSuccess`/`onError` callbacks in all examples.
- **Comments** — the SDK integration comments are intentionally verbose — they're part of the learning experience. Keep them clear and accurate.

---

## Reporting security issues

Please **do not** open a public GitHub issue for security vulnerabilities. Email [hello@prelaunchwaitlist.com](mailto:hello@prelaunchwaitlist.com) directly.

---

## License

By contributing you agree that your changes will be licensed under the [Apache 2.0 License](LICENSE) that covers this project.
