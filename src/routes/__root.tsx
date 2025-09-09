import { Outlet, createRootRoute } from "@tanstack/react-router";

export const Route = createRootRoute({
  component: () => (
    <>
      <nav>
        <a href="/page1">Page1</a> | <a href="/page2">Page2</a>
      </nav>
      <Outlet />
    </>
  ),
});
