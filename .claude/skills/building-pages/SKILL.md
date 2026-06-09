---
name: building-pages
description: Use when adding a new page, API route, or UI component to this Next.js + Tailwind + shadcn scaffold - explains the project layout, the App Router conventions used here, the in-memory data layer, and the available UI components.
---

# Building Pages in This Scaffold

You are helping a workshop team add features to a Next.js (App Router) +
Tailwind + shadcn project. This skill is about *how this codebase is wired*, so
new code matches what's already here.

## Project layout

```
src/
  app/                  # App Router: each folder = a route
    page.tsx            # "/"
    employees/page.tsx  # "/employees"
    api/<name>/route.ts # JSON endpoints (GET/POST handlers)
    layout.tsx          # shared shell (header, footer)
    globals.css         # theme + the retro helper classes
  components/
    ui/                 # vendored shadcn components (Button, Table, Card, Badge)
    site-header.tsx     # the nav
  data/                 # the in-memory "database" (see domain-modeling skill)
  lib/utils.ts          # cn() helper for className merging
```

Path alias: `@/` maps to `src/`. Import with `import { Button } from "@/components/ui/button"`.

## Add a page

Create `src/app/<route>/page.tsx` exporting a default React component. Pages are
**Server Components** by default, so you can read data directly:

```tsx
import { getEmployees } from "@/data/db";

export default function MyPage() {
  const employees = getEmployees();
  return <div>{employees.length} employees</div>;
}
```

Add it to the nav in `src/components/site-header.tsx` if it should be reachable.
If a page needs interactivity (state, onClick), put `"use client";` at the top.

## Add an API route

Create `src/app/api/<name>/route.ts` and export `GET`/`POST` functions:

```ts
import { NextResponse } from "next/server";
import { getEmployees } from "@/data/db";

export function GET() {
  return NextResponse.json(getEmployees());
}
```

Dynamic segments use a folder like `api/employees/[id]/route.ts` and read
`await params`. See the existing routes for the exact shape.

## Use the UI components

The look is a deliberately plain "internal tool" style. Reuse what's there:

- `Card`, `CardHeader`, `CardTitle`, `CardContent` — boxed panels.
- `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell`.
- `Button` (variants: `default`, `primary`, `destructive`, `ghost`, `link`).
- `Badge` (variants: `default`, `outline`, `accent`).
- Helper CSS classes in `globals.css`: `retro-table`, `retro-panel`,
  `retro-titlebar`. Prefer these over inventing new styles.

Need another shadcn component (e.g. a dialog or input)? You can add it with
`npx shadcn@latest add <component>`, then keep styling it plainly.

## Run it

```
npm install
npm run dev      # http://localhost:3000
```

Data lives in memory and resets on restart — that's expected for the workshop.
