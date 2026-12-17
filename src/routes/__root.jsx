import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHeader, getRequestHost } from "@tanstack/react-start/server";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { NotFound } from "@/components/NotFound";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/lib/AuthContext";
import { company, site } from "@/lib/site-config";
import { PREVIEW_ROBOTS, isProductionRequest } from "@/lib/indexing";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { Base44Scripts } from "base44:document";
import appCss from "@/index.css?url";

// Host candidates of the current request: the Host header and X-Forwarded-Host on the server,
// the page's own host name in the browser. Never logged or returned.
const requestHosts = createIsomorphicFn()
  .server(() => [getRequestHost(), getRequestHeader("x-forwarded-host") || ""])
  .client(() => [window.location.hostname]);

export const Route = createRootRoute({
  // Preview protection (defence in depth): only the production host is indexable.
  loader: () => ({ production: isProductionRequest(requestHosts()) }),
  // Same signal as a response header for crawlers that skip the HTML.
  headers: ({ loaderData }) =>
    loaderData?.production ? undefined : { "X-Robots-Tag": PREVIEW_ROBOTS },
  // Per-page <title>/meta come from each route's head(); this is the shared base.
  head: ({ loaderData }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Tardelli Data Consulting" },
      { name: "description", content: company.description },
      { name: "theme-color", content: "#09243E" },
      // Off production every page, the 404 included, is noindex, nofollow.
      ...(loaderData?.production ? [] : [{ name: "robots", content: PREVIEW_ROBOTS }]),
    ],
    // No icon link: the platform adds the app's logo when serving.
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Sora:wght@500;600;700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
  component: RootComponent,
});

function RootComponent() {
  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col bg-white">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
      <Toaster />
    </AuthProvider>
  );
}

// The document. There is no index.html: the server renders <html> from here.
function RootDocument({ children }) {
  return (
    <html lang={site.lang}>
      <head>
        <HeadContent />
      </head>
      {/* data-react-root: the builder's preview bridge looks for #root and falls back to this. */}
      <body data-react-root="true">
        {children}
        <Base44Scripts />
        <Scripts />
      </body>
    </html>
  );
}