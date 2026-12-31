import { useLayoutEffect, useRef, useState } from "react";

interface FlipWordsProps {
  words: string[];
  interval?: number;
  className?: string;
}

/**
 * Container text flip: one word at a time flips in with a 3D blur/translate
 * motion while the mask width morphs to fit. The visual is aria-hidden; pass
 * the full meaning in surrounding copy / aria-label.
 */
export default function FlipWords({ words, interval = 2400, className = "" }: FlipWordsProps) {
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState<number | undefined>(undefined);
  const wordRef = useRef<HTMLSpanElement | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      if (wordRef.current) setWidth(wordRef.current.offsetWidth);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [index]);

  useLayoutEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, interval);
    return () => window.clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className={`flip ${className}`.trim()}>
      <span className="flip__mask" style={width ? { width } : undefined}>
        <span key={index} ref={wordRef} className="flip__word" aria-hidden="true">
          {words[index]}
        </span>
      </span>
    </span>
  );
}