# Arkite Admin Starter

A Next.js App Router template for multi-tenant admin panels. Start with a dashboard, a searchable user directory, billing views and settings, then connect your own data and authentication.

**[Live dashboard](https://starter.foson.co/)** · **[Users](https://starter.foson.co/users/)** · **[Reports](https://starter.foson.co/reports/)** · **[Arkite UI](https://ui.foson.co/)** · **[Storybook](https://ui.foson.co/storybook/)**

[![Community 1.0 preview dashboard showing revenue, tenants by plan and recent signups](.github/images/dashboard.png)](https://starter.foson.co/)

## Template and live preview

|            | Public template                      | Hosted Community 1.0 preview                    |
| ---------- | ------------------------------------ | ----------------------------------------------- |
| UI version | `@arkite-ui/core` at `^0.27.0`       | Community 1.0 release candidate                 |
| User data  | Local Next.js mock API               | Static demo with sample data in the browser     |
| Dashboard  | Core statistics cards and sparklines | Interactive revenue chart and tenant breakdown  |
| Users      | Core `DataTable`                     | Responsive DataGrid with table and card layouts |

The screenshots show the hosted preview. Cloning the template gives you the public dependency versions in [package.json](./package.json). You can run it without a private registry or license key.

## Run locally

Use **Use this template** on GitHub or clone the repository. With Node.js 22 and pnpm 10 installed, run the following commands from the project root.

```bash
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000). The [Users page](http://localhost:3000/users) calls the included mock API.

## Explore the hosted preview

Try the [component examples](https://starter.foson.co/components/), [interactive reports](https://starter.foson.co/reports/) and [mobile directory](https://starter.foson.co/users/). The hosted demo uses sample records. See the [version guides](https://ui.foson.co/guides/) before copying an example into a project using the stable template.

## Try the responsive directory

Open [Users](https://starter.foson.co/users/), sort by name and select a row. Narrow the window to see the same selection in a card. The available content width determines the layout, so a tablet with the sidebar open can show cards too.

[![Desktop directory with a sortable table and selection checkboxes](.github/images/users-desktop.png)](https://starter.foson.co/users/)

<p>
  <img src=".github/images/users-tablet.png" width="70%" alt="Tablet directory with a sidebar and stacked user cards" />
  <img src=".github/images/users-mobile.png" width="27%" alt="Phone directory with user cards and bottom navigation" />
</p>

Change the range on the [dashboard](https://starter.foson.co/) or open the [standalone revenue chart](https://starter.foson.co/showcase/) used on the Arkite UI homepage. The chart supports arrow keys when focused.

## Find the code

| Source                                         | What to customize                                                                         |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------- |
| [Application shell](./app/shell.tsx)           | Navigation, tenant selection, command palette, permissions and sign-out                   |
| [Dashboard](./app/page.tsx)                    | Metrics, service status, plan usage and recent activity                                   |
| [Users](./app/users/page.tsx)                  | Pagination, filtering, row details and bulk actions                                       |
| [Users API](./app/api/users/route.ts)          | Replace sample data with your backend while preserving the page, sort and filter contract |
| [Reports](./app/reports/page.tsx)              | Report filters, visualizations and table data                                             |
| [Billing](./app/billing/page.tsx)              | Date ranges, table and card views, and row actions                                        |
| [Activity](./app/activity/page.tsx)            | Cursor pagination and feed filters                                                        |
| [Settings](./app/settings/page.tsx)            | Forms, avatar selection and confirmation dialogs                                          |
| [Component gallery](./app/components/page.tsx) | Inputs, loading states, overlays and virtual lists                                        |
| [Industry themes](./app/industry-themes.tsx)   | Color and density presets                                                                 |

## Component reference

For coding agents, use `node_modules/@arkite-ui/core/llms-full.txt` for the installed version. Browse the [online index](https://ui.foson.co/llms.txt) for examples and the [library repository](https://github.com/foson-co/arkite-ui) for release information.

## License

[MIT](./LICENSE) © [Foson](https://foson.co/). See [Community and planned Pro features](https://ui.foson.co/pricing/).
