import React from 'react';
import { Text, type StyleProp, type TextStyle } from 'react-native';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface RichTextProps {
  text: string;
  style?: StyleProp<TextStyle>;
  lang?: string;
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

export const RichText: React.FC<RichTextProps> = ({ text, style, lang }) => {
  if (!text) return null;

  const hasMath = text.includes('$');
  if (!hasMath) {
    return (
      <Text style={style} lang={lang}>
        {text}
      </Text>
    );
  }

  const tokens = tokenizeMath(text);
  return (
    <Text style={style} lang={lang}>
      {tokens.map((tok, idx) => {
        if (tok.kind === 'text') {
          return <React.Fragment key={idx}>{tok.value}</React.Fragment>;
        }
        const html = katex.renderToString(tok.value, {
          displayMode: tok.kind === 'display',
          throwOnError: false,
          strict: false,
        });
        return (
          <span
            key={idx}
            style={{
              display: tok.kind === 'display' ? 'block' : 'inline',
              margin: tok.kind === 'display' ? '6px 0' : undefined,
            }}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </Text>
  );
};
