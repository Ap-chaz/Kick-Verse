import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  useNavigate,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { BottomNav } from "@/components/kv/BottomNav";
import { AppProvider, useAppStore } from "@/lib/store";

function NotFoundComponent() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-extrabold text-gradient">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Off the pitch</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This page doesn't exist in KickVerse.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="grad-cta press inline-flex items-center justify-center rounded-2xl px-5 py-3 font-display text-sm font-bold text-primary-foreground"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-xl font-bold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong. Try again or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="grad-cta press inline-flex items-center justify-center rounded-2xl px-5 py-3 font-display text-sm font-bold text-primary-foreground"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-2xl border border-border px-5 py-3 text-sm font-medium text-foreground"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "KickVerse — Connect. Compete. Conquer." },
      {
        name: "description",
        content:
          "Your KickVerse home: weekly National League progress, remaining matches, group rank and prizes.",
      },
      { name: "theme-color", content: "#0b1020" },
      { property: "og:title", content: "KickVerse — Connect. Compete. Conquer." },
      {
        property: "og:description",
        content: "Your KickVerse home: weekly National League progress, remaining matches, group rank and prizes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "KickVerse — Connect. Compete. Conquer." },
      { name: "twitter:description", content: "Your KickVerse home: weekly National League progress, remaining matches, group rank and prizes." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/d4e10175-0708-471a-941e-ff97ac7b73ae" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/d4e10175-0708-471a-941e-ff97ac7b73ae" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Manrope:wght@400;500;600;700&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <AuthGate>
          <div className="mx-auto min-h-dvh w-full max-w-[520px] px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-32">
            <Outlet />
          </div>
          <NavGate />
        </AuthGate>
      </AppProvider>
    </QueryClientProvider>
  );
}

const PUBLIC_PATHS = new Set(["/register"]);

function AuthGate({ children }: { children: ReactNode }) {
  const { state } = useAppStore();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();

  useEffect(() => {
    if (!state.registered && !PUBLIC_PATHS.has(pathname)) {
      navigate({ to: "/register" });
    }
  }, [state.registered, pathname, navigate]);

  return <>{children}</>;
}

function NavGate() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (PUBLIC_PATHS.has(pathname)) return null;
  return <BottomNav />;
}
