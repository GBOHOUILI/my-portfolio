import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppShell, ROUTER_BASENAME } from "./App";

export function render(path: string): string {
  return renderToString(
    <StaticRouter basename={ROUTER_BASENAME} location={ROUTER_BASENAME + path}>
      <AppShell />
    </StaticRouter>,
  );
}
