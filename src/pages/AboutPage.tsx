import { ArticleText } from "../components/ArticleText";
import { PageMetadata } from "../components/PageMetadata";
import about from "../data/aboutMe.md?raw";
import { home, name } from "../locales/pt-BR";

export default function AboutPage() {
  return (
    <article className="py-16 md:py-24">
      <PageMetadata path="/sobre" title={`${home.aboutLabel} · ${name}`} description={home.about} />
      <ArticleText text={about} />
    </article>
  );
}
