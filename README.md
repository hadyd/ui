## @mirae/bo-core design system

Reusable React + Tailwind components packaged so you can install straight from a git URL with npm.

### Install from git

```bash
# pick the protocol/tag/branch that matches your repo hosting
npm install <git-url-to-bo-core>#main
```

Then import the compiled styles and components:

```tsx
import "@mirae/bo-core/style.css"
import { Button, Sidebar, AppSidebar, AppLayout } from "@mirae/bo-core"
```

### Build the package

```bash
npm run build
```

This generates `dist/` with ESM + CJS bundles, ready for `npm install <git-url>` consumers.

### Local development

- `npm run dev` – playground using `src/App.tsx`
- `npm run lint` – lint the source
- `npm run preview` – preview the built playground
