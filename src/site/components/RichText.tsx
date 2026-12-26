import * as React from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface RichTextProps {
  text?: string;
  content?: string;
  className?: string;
  lang?: string;
  inline?: boolean;
}

interface Token {
  kind: 'text' | 'inline' | 'display';
  value: string;
}

function tokenizeMath(input: string): Token[] {
  const tokens: Token[] = [];
  const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ kind: 'text', value: input.slice(lastIndex, match.index) });
    }
    if (match[1] !== undefined) {
      tokens.push({ kind: 'display', value: match[1] });
    } else if (match[2] !== undefined) {
      tokens.push({ kind: 'inline', value: match[2] });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    tokens.push({ kind: 'text', value: input.slice(lastIndex) });
  }
  return tokens;
}

export function RichText({ text, content, className = '', lang, inline = false }: RichTextProps) {
  const raw = text ?? content ?? '';
  if (!raw) return null;

  const hasMath = raw.includes('$');
  const Comp = inline ? 'span' : 'div';
  // Statement, match and sequence questions put each item on its own line; keep those line breaks.
  const cls = `whitespace-pre-line ${className}`.trim();

  if (!hasMath) {
    return (
      <Comp className={cls} lang={lang}>
        {raw}
      </Comp>
    );
  }

  const tokens = tokenizeMath(raw);

  return (
    <Comp className={cls} lang={lang}>
      {tokens.map((tok, idx) => {
        if (tok.kind === 'text') {
          return <span key={idx}>{tok.value}</span>;
        }
        try {
          const html = katex.renderToString(tok.value, {
            displayMode: tok.kind === 'display',
            throwOnError: false,
          });
          return (
            <span
              key={idx}
              dangerouslySetInnerHTML={{ __html: html }}
              className="inline-block px-0.5"
            />
          );
        } catch {
          return <span key={idx}>{tok.value}</span>;
        }
      })}
    </Comp>
  );
}
