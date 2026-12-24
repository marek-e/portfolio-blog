import { Pre } from './Pre';

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  className?: string;
}

export function CodeBlock({ code, language, filename, className }: CodeBlockProps) {
  return (
    <Pre data-language={language} filename={filename} wrapperClassName={className}>
      <code>{code}</code>
    </Pre>
  );
}
