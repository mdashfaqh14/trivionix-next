"use client";

import { motion } from "framer-motion";

type SplitTextProps = {
  /** Words separated by spaces. A standalone `<br/>` token inserts a desktop-only line break. */
  text: string;
  /**
   * title     → each char drops from y:-40, stagger 70ms
   * paragraph → each char rises from y:10,  stagger 25ms
   * Both: 800ms easeOut, replays every time the char re-enters the viewport.
   */
  type?: "title" | "paragraph";
};

const inlineBlock = { display: "inline-block", textTransform: "none" } as const;

export default function SplitText({ text, type = "title" }: SplitTextProps) {
  const isTitle = type === "title";
  const words = text.split(" ");
  const stagger = isTitle ? 0.07 : 0.025;

  // Global character index (across words) so the stagger runs through the whole string.
  const offsets: number[] = [];
  words.reduce((acc, word) => {
    offsets.push(acc);
    return word === "<br/>" ? acc : acc + word.length;
  }, 0);

  return (
    <>
      {words.map((word, wi) =>
        word === "<br/>" ? (
          <br key={wi} className="desktop-br" />
        ) : (
          <span key={wi} style={{ display: "inline-block", whiteSpace: "nowrap" }}>
            {word.split("").map((ch, ci) => (
              <motion.span
                key={ci}
                initial={{ opacity: 0, y: isTitle ? -40 : 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: (offsets[wi] + ci) * stagger, duration: 0.8, ease: "easeOut" }}
                style={inlineBlock}
              >
                {ch}
              </motion.span>
            ))}
            {wi !== words.length - 1 && words[wi + 1] !== "<br/>" && <span style={inlineBlock}>{" "}</span>}
          </span>
        ),
      )}
    </>
  );
}
