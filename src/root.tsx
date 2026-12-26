import { useEffect, useRef, type ReactNode } from "react";
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
  useMatch,
} from "react-router";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import "./index.css";

export function Layout({ children }: { children: ReactNode }) {
  // O mesmo 404.html atende URLs desconhecidas que podem corresponder a rotas diferentes.
  const staticError = useMatch("/404");
  return (
    <html lang="pt-BR">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Evita a busca automática de /favicon.ico até a aprovação do SVG. */}
        <link rel="icon" href="data:," />
        <Meta />
        <Links />
      </head>
      <body className="min-h-screen bg-canvas text-copy antialiased">
        {children}
        {!staticError && (
          <>
            <ScrollRestoration />
            <Scripts />
          </>
        )}
      </body>
    </html>
  );
}

export default function App() {
  const { pathname, hash } = useLocation();
  const staticError = useMatch("/404");
  const previousPath = useRef(pathname);
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    if (previousPath.current !== pathname && !hash) {
      main.current?.focus({ preventScroll: true });
    }
    previousPath.current = pathname;
  }, [pathname, hash]);

  return (
    <>
      {!staticError && <Header />}
      <main ref={main} tabIndex={-1} className="mx-auto max-w-site px-5 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
