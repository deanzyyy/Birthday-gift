import { Fragment } from "react";

/**
 * Renders multi-paragraph text safely, preserving blank-line paragraphs and
 * single line breaks inside each paragraph.
 *
 * @param {{ text: string, paragraphClassName?: string }} props
 */
export default function FormattedText({ text, paragraphClassName = "" }) {
  if (!text) return null;

  const paragraphs = text
    .trim()
    .split(/\n\s*\n/)
    .filter((p) => p.trim().length > 0);

  return (
    <>
      {paragraphs.map((paragraph, pIdx) => {
        const lines = paragraph.split("\n");
        return (
          <p key={pIdx} className={paragraphClassName}>
            {lines.map((line, lIdx) => (
              <Fragment key={lIdx}>
                {line}
                {lIdx < lines.length - 1 && <br />}
              </Fragment>
            ))}
          </p>
        );
      })}
    </>
  );
}
