import Markdown from "react-markdown";

export function ArticleText({ text, mediaLink }: { text: string; mediaLink?: string }) {
  return (
    <div className="space-y-6 wrap-anywhere leading-[1.75] md:text-[length:var(--article-size,1.0625rem)] [&_code]:text-[0.92em] [&_code]:text-action [&_h2]:mt-14 [&_h3]:mt-10 [&_h3]:text-xl [&_h3]:tracking-tight [&_li]:mt-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6">
      <Markdown
        skipHtml
        components={{
          h1: ({ children }) => <h1 className="mb-10 text-display">{children}</h1>,
          a: ({ href, children }) =>
            href && (href === mediaLink || href.startsWith("https://")) ? (
              <a href={href} className="text-action underline underline-offset-4 hover:text-title">
                {children}
              </a>
            ) : (
              <>{children}</>
            ),
        }}
      >
        {text}
      </Markdown>
    </div>
  );
}
