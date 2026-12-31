import { useInView } from "../hooks/useInView";

interface BlurWordsProps {
  text: string;
  className?: string;
  /** Stagger between words, ms. */
  step?: number;
  /** Animate immediately (above-the-fold) instead of waiting for scroll. */
  immediate?: boolean;
}

/**
 * Text animation blur-fade-in: words start blurred, lowered and transparent,
 * then stagger into focus when scrolled into view. Word spacing comes from
 * .blur-word margin so line wraps stay clean.
 */
export default function BlurWords({ text, className = "", step = 55, immediate = false }: BlurWordsProps) {
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.3 });
  const shown = immediate || inView;
  const words = text.split(" ");

  return (
    <span ref={ref} className={`blur-words${shown ? " is-in" : ""} ${className}`.trim()} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="blur-word"
          style={{ animationDelay: `${i * step}ms` }}
          aria-hidden="true"
        >
          {word}
        </span>
      ))}
    </span>
  );
}