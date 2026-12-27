import { internal } from "../locales/pt-BR";

export default function NotFoundPage() {
  return (
    <section className="py-24 text-center">
      <title>{internal.missing}</title>
      <meta name="robots" content="noindex" />
      <p className="mb-4">404</p>
      <h1 className="text-display">{internal.missing}</h1>
      <a href="/" className="cta mt-8">
        {internal.backHome}
      </a>
    </section>
  );
}
