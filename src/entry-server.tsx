import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import App from './App';
import { PRERENDER_PATHS, ROUTE_PATHS } from './data/routes';
import { SITE_URL } from './data/site';

export { PRERENDER_PATHS, ROUTE_PATHS, SITE_URL };

export interface RenderResult {
  html: string;
  helmet: HelmetServerState | undefined;
}

/**
 * Renders one route to an HTML string for the static prerender script.
 * Uses the same App tree as the browser build with a StaticRouter.
 */
export function render(url: string): RenderResult {
  const helmetContext: { helmet?: HelmetServerState } = {};

  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </StaticRouter>
    </HelmetProvider>,
  );

  return { html, helmet: helmetContext.helmet };
}
