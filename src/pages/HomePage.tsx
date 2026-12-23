import { home } from "../locales/pt-BR";

export default function HomePage() {
  return (
    <>
      <title>{home.title}</title>
      <meta name="description" content={home.description} />
      <h1 className="py-16 text-hero leading-[1.13] font-semibold wrap-anywhere text-heading">
        {home.title}
      </h1>
    </>
  );
}
