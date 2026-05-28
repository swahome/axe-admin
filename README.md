# Axe Admin Dashboard

Axe Admin is a repackaged dashboard UI built for custom internal and public use on top of the original Shadcn Admin project. It keeps the original component approach and extends it with Axe-specific demo workspaces and content.

![alt text](public/images/axe-admin.png)


This repository adapts the upstream work by [@satnaing](https://github.com/satnaing) and is published with explicit credit to the original author. The UI foundation, layout system, and many component patterns come from [satnaing/shadcn-admin](https://github.com/satnaing/shadcn-admin), with local branding, dashboard variants, and content changes layered on top.

## Features

- Light/dark mode
- Responsive
- Accessible
- With built-in Sidebar component
- Global search command
- 10+ pages
- Extra custom components
- RTL support
- Switchable Axe Admin, Axe Inc, and Axe Corp. dashboard presets
- Standalone public error pages for 401, 403, 404, 500, and 503 routes

<details>
<summary>Customized Components (click to expand)</summary>

This project uses Shadcn UI components, but some have been slightly modified for better RTL (Right-to-Left) support and other improvements. These customized components differ from the original Shadcn UI versions.

If you want to update components using the Shadcn CLI (e.g., `npx shadcn@latest add <component>`), it's generally safe for non-customized components. For the listed customized ones, you may need to manually merge changes to preserve the project's modifications and avoid overwriting RTL support or other updates.

> If you don't require RTL support, you can safely update the 'RTL Updated Components' via the Shadcn CLI, as these changes are primarily for RTL compatibility. The 'Modified Components' may have other customizations to consider.

### Modified Components

- scroll-area
- sonner
- separator

### RTL Updated Components

- alert-dialog
- calendar
- command
- dialog
- dropdown-menu
- select
- table
- sheet
- sidebar
- switch

**Notes:**

- **Modified Components**: These have general updates, potentially including RTL adjustments.
- **RTL Updated Components**: These have specific changes for RTL language support (e.g., layout, positioning).
- For implementation details, check the source files in `src/components/ui/`.
- All other Shadcn UI components in the project are standard and can be safely updated via the CLI.

</details>

## Tech Stack

**UI:** [ShadcnUI](https://ui.shadcn.com) (TailwindCSS + RadixUI)

**Build Tool:** [Vite](https://vitejs.dev/)

**Routing:** [TanStack Router](https://tanstack.com/router/latest)

**Type Checking:** [TypeScript](https://www.typescriptlang.org/)

**Linting/Formatting:** [ESLint](https://eslint.org/) & [Prettier](https://prettier.io/)

**Icons:** [Lucide Icons](https://lucide.dev/icons/), [Tabler Icons](https://tabler.io/icons) (Brand icons only)

**Auth (partial):** [Clerk](https://go.clerk.com/GttUAaK)

## Credits

- Original project and design foundation: [satnaing/shadcn-admin](https://github.com/satnaing/shadcn-admin)
- Original author: [@satnaing](https://github.com/satnaing)
- This repo: Axe-specific repackaging and demo data adjustments on top of the upstream UI

## Run Locally

Clone the project

```bash
  git clone https://github.com/swahome/axe-admin.git
```

Go to the project directory

```bash
  cd axe-admin
```

Install dependencies

```bash
  pnpm install
```

Start the server

```bash
  pnpm run dev
```

## Author

Original UI foundation by [@satnaing](https://github.com/satnaing). Axe Admin repackaging and downstream changes maintained in this repository.

## License

Licensed under the [MIT License](https://choosealicense.com/licenses/mit/)
