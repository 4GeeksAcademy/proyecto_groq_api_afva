import { Fragment, type ReactNode } from 'react'

/**
 * Minimal Markdown renderer for demo content: code fences, unordered/ordered
 * lists, paragraphs, **bold**, *italic* and `inline code`.
 */
interface MessageContentProps {
  content: string
}

type Block =
  | { kind: 'code'; language: string; code: string }
  | { kind: 'ul' | 'ol'; items: string[] }
  | { kind: 'p'; lines: string[] }

const CODE_FENCE = /```(\w*)\n([\s\S]*?)```/g

function parseText(text: string): Block[] {
  return text
    .split(/\n{2,}/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk): Block => {
      const lines = chunk.split('\n')
      if (lines.every((l) => /^[-*] /.test(l))) {
        return { kind: 'ul', items: lines.map((l) => l.slice(2)) }
      }
      if (lines.every((l) => /^\d+\. /.test(l))) {
        return { kind: 'ol', items: lines.map((l) => l.replace(/^\d+\. /, '')) }
      }
      return { kind: 'p', lines }
    })
}

function parseBlocks(content: string): Block[] {
  const blocks: Block[] = []
  let lastIndex = 0
  for (const match of content.matchAll(CODE_FENCE)) {
    blocks.push(...parseText(content.slice(lastIndex, match.index)))
    blocks.push({ kind: 'code', language: match[1] || 'text', code: match[2].replace(/\n$/, '') })
    lastIndex = (match.index ?? 0) + match[0].length
  }
  blocks.push(...parseText(content.slice(lastIndex)))
  return blocks
}

function renderInline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={i} className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-brand">
          {part.slice(1, -1)}
        </code>
      )
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={i}>{part.slice(1, -1)}</em>
    }
    return <Fragment key={i}>{part}</Fragment>
  })
}

export function MessageContent({ content }: MessageContentProps) {
  const blocks = parseBlocks(content)

  return (
    <div className="flex min-w-0 flex-col gap-3 text-sm leading-relaxed">
      {blocks.map((block, index) => {
        if (block.kind === 'code') {
          return (
            <div key={index} className="overflow-hidden rounded-lg border border-border bg-background">
              <div className="border-b border-border px-3 py-1.5 font-mono text-xs text-muted-foreground">
                {block.language}
              </div>
              <pre className="overflow-x-auto p-3 font-mono text-xs leading-relaxed text-foreground">
                <code>{block.code}</code>
              </pre>
            </div>
          )
        }
        if (block.kind === 'ul' || block.kind === 'ol') {
          const List = block.kind
          return (
            <List
              key={index}
              className={`flex flex-col gap-1 pl-5 ${block.kind === 'ul' ? 'list-disc' : 'list-decimal'} marker:text-muted-foreground`}
            >
              {block.items.map((item, i) => (
                <li key={i}>{renderInline(item)}</li>
              ))}
            </List>
          )
        }
        if (block.kind !== 'p') return null
        return (
          <p key={index} className="text-pretty break-words">
            {block.lines.map((line, i) => (
              <Fragment key={i}>
                {i > 0 ? <br /> : null}
                {renderInline(line)}
              </Fragment>
            ))}
          </p>
        )
      })}
    </div>
  )
}
