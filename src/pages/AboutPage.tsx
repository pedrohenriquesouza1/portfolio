import { ArticleText } from "../components/ArticleText";
import about from "../data/aboutMe.md?raw";
import { home, name } from "../locales/pt-BR";

export default function AboutPage() {
  return (
    <article className="py-16 md:py-24">
      <title>{`${home.aboutLabel} · ${name}`}</title>
      <meta name="description" content={home.about} />
      <ArticleText text={about} />
    </article>
  );
}
