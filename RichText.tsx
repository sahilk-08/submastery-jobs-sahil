import { Fragment } from "react";
import { Link } from "react-router-dom";

/**
 * Renders the little bit of formatting the copy uses: **bold** and [label](/path).
 * Internal links go through react-router, so clicking one does not reload the page.
 */
export default function RichText({ text }: { text: string }) {
  const tokens = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean);

  return (
    <>
      {tokens.map((token, index) => {
        if (token.startsWith("**") && token.endsWith("**")) {
          return <strong key={index}>{token.slice(2, -2)}</strong>;
        }

        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
        if (link) {
          const label = link[1];
          const href = link[2];
          if (href.startsWith("/")) {
            return (
              <Link key={index} to={href}>
                {label}
              </Link>
            );
          }
          return (
            <a key={index} href={href} target="_blank" rel="noopener">
              {label}
            </a>
          );
        }

        return <Fragment key={index}>{token}</Fragment>;
      })}
    </>
  );
}
