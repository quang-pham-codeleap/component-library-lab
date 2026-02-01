# Component Library Lab

> The "Look Before You Leap" Sandbox.

This is a collaborative research and development environment designed to run in [StackBlitz](https://stackblitz.com/). Use this space to deconstruct existing UI patterns and prototype new components alongside industry-standard libraries.

## Mission: Stop Reinventing the Wheel

Before we write a single code that can goes live in the Library, we research. This project exists to ensure our components are built on a foundation of existing best practices rather than "gut feelings."

## Why This Project?

- **Benchmarking:** Rapidly compare how libraries like Radix, Headless UI, or Aria-Kit handle complex states (accessibility, keyboard navigation, focus management).
- **Collaborative Prototyping:** Share a live URL with the team to debate a pattern before it's committed to the main library.
- **Zero-Overhead Exploration:** A lightweight, dependency-lean environment where you can "break things" without too much overhead.

## How to Use

1. Open this repo in StackBlitz.
2. Install the specific UI library you are researching.
3. Create a new folder under the directory `researches` along with the routes under the `routes` folder.
4. Build a "Proof of Concept" (PoC) in the given folder.
5. Share the link for Peer Review

# Getting Started

To run this application

1/ Add `.npmrc` to install `@jtl/platform-internal-react`

```bash
touch .npmrc
```

2/ Install dependency and Start

```bash
yarn install
yarn run dev
```

# Building For Production

To build this application for production:

```bash
yarn run build
```

## Testing

This project uses [Vitest](https://vitest.dev/) for testing. You can run the tests with:

```bash
yarn run test
```

## Styling

This project uses [Tailwind CSS](https://tailwindcss.com/) for styling.

## Linting & Formatting

This project uses [eslint](https://eslint.org/) and [prettier](https://prettier.io/) for linting and formatting. Eslint is configured using [tanstack/eslint-config](https://tanstack.com/config/latest/docs/eslint). The following scripts are available:

```bash
yarn run lint
yarn run format
yarn run check
```

## Shadcn

Add components using the latest version of [Shadcn](https://ui.shadcn.com/).

```bash
pnpm dlx shadcn@latest add button
```

## Routing

This project uses [TanStack Router](https://tanstack.com/router). The initial setup is a file based router. Which means that the routes are managed as files in `src/routes`.

### Adding A Route

To add a new route to your application just add another a new file in the `./src/routes` directory.

TanStack will automatically generate the content of the route file for you.

Now that you have two routes you can use a `Link` component to navigate between them.

### Adding Links

To use SPA (Single Page Application) navigation you will need to import the `Link` component from `@tanstack/react-router`.

```tsx
import { Link } from '@tanstack/react-router'
```

Then anywhere in your JSX you can use it like so:

```tsx
<Link to="/about">About</Link>
```

This will create a link that will navigate to the `/about` route.

More information on the `Link` component can be found in the [Link documentation](https://tanstack.com/router/v1/docs/framework/react/api/router/linkComponent).

### Using A Layout

In the File Based Routing setup the layout is located in `src/routes/__root.tsx`. Anything you add to the root route will appear in all the routes. The route content will appear in the JSX where you use the `<Outlet />` component.

Here is an example layout that includes a header:

```tsx
import { Outlet, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

import { Link } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: () => (
    <>
      <header>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
        </nav>
      </header>
      <Outlet />
      <TanStackRouterDevtools />
    </>
  ),
})
```

The `<TanStackRouterDevtools />` component is not required so you can remove it if you don't want it in your layout.

More information on layouts can be found in the [Layouts documentation](https://tanstack.com/router/latest/docs/framework/react/guide/routing-concepts#layouts).
