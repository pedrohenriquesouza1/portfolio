import type { ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import "./index.css";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico?v=2" />
        <Meta />
        <Links />
      </head>
      <body className="min-h-screen bg-canvas text-copy antialiased">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-site px-5">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
