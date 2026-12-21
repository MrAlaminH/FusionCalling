import { SyntaxHighlighter, vscDarkPlus } from "./highlighter";
import CodeCopyButton from "./code-copy-button";

interface CodeBlockProps {
  code: string;
  language: string;
  filename?: string;
}

export default function CodeBlock({
  code,
  language,
  filename,
}: CodeBlockProps) {
  return (
    <div className="relative group my-6">
      {filename && (
        <div className="bg-zinc-950 px-4 py-2 text-sm text-gray-400 border-b border-white/10 rounded-t-xl">
          {filename}
        </div>
      )}
      <div className="relative">
        <CodeCopyButton code={code} />
        <SyntaxHighlighter
          language={language}
          style={vscDarkPlus}
          customStyle={{
            margin: 0,
            borderRadius: filename ? "0 0 0.75rem 0.75rem" : "0.75rem",
            padding: "1.5rem",
            fontSize: "0.875rem",
            lineHeight: "1.6",
          }}
          showLineNumbers={code.split("\n").length > 5}
        >
          {code}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}

// Bare highlighter for server parents that pre-render CodeTabs panels.
export function HighlightedCode({ code, language }: { code: string; language: string }) {
  return (
    <SyntaxHighlighter
      language={language}
      style={vscDarkPlus}
      customStyle={{
        margin: 0,
        borderRadius: 0,
        padding: "1.5rem",
        fontSize: "0.875rem",
        lineHeight: "1.6",
      }}
      showLineNumbers={code.split("\n").length > 5}
    >
      {code}
    </SyntaxHighlighter>
  );
}
