import type { ComponentPropsWithoutRef } from 'react';
import {
  Check,
  CodeXmlIcon,
  Copy01Icon,
  FileScriptIcon,
  Globe02Icon,
  Html5Icon,
  JavaScriptIcon,
  PythonIcon,
  ReactIcon,
  TerminalIcon,
  TextAlignLeftIcon,
  TypescriptIcon,
} from '@hugeicons/core-free-icons';
import { initCopyButton } from '@/lib/copy-buttons';
import { cn } from '@/lib/utils';
import { Icon } from '../shared/Icon';
import './code-block.css';

const languageIcons = new Map([
  ['bash', TerminalIcon],
  ['sh', TerminalIcon],
  ['shell', TerminalIcon],
  ['plaintext', TextAlignLeftIcon],
  ['md', FileScriptIcon],
  ['markdown', FileScriptIcon],
  ['html', Html5Icon],
  ['http', Globe02Icon],
  ['js', JavaScriptIcon],
  ['javascript', JavaScriptIcon],
  ['ts', TypescriptIcon],
  ['typescript', TypescriptIcon],
  ['tsx', ReactIcon],
  ['jsx', ReactIcon],
  ['python', PythonIcon],
]);

interface PreProps extends ComponentPropsWithoutRef<'pre'> {
  'data-language'?: string;
  filename?: string;
  wrapperClassName?: string;
}

export function Pre({
  children,
  className,
  'data-language': language = 'plaintext',
  filename,
  wrapperClassName,
  ...props
}: PreProps) {
  return (
    <div data-pre className={cn('code-folder not-prose relative my-6 min-w-0', wrapperClassName)}>
      <div data-language-header className="code-tab font-mono text-[13px]">
        <Icon
          icon={languageIcons.get(language) ?? CodeXmlIcon}
          className="text-mdx-ink size-[18px] shrink-0"
          strokeWidth={2}
          aria-hidden="true"
        />
        <span className="truncate" title={filename}>
          {filename || language}
        </span>
        {filename && <span className="text-muted-foreground text-xs">{language}</span>}
        <svg className="code-tab-edge" viewBox="0 0 44 36" aria-hidden="true">
          <path d="M0 .5C19 .5 15 35.5 38 35.5H44V36H0Z" fill="var(--sheet)" />
          <path d="M0 .5C19 .5 15 35.5 38 35.5H44" stroke="var(--seam)" fill="none" />
        </svg>
      </div>
      <div className="code-sheet">
        <pre className={cn('overflow-x-auto font-mono text-sm leading-6', className)} {...props}>
          {children}
        </pre>
        <button
          ref={initCopyButton}
          type="button"
          data-copy-button
          className="code-copy grid size-11 cursor-pointer place-items-center rounded-xl"
          aria-label="Copy code"
        >
          <Icon icon={Copy01Icon} strokeWidth={2} className="size-4" aria-hidden="true" />
          <Icon icon={Check} strokeWidth={2} className="size-4" aria-hidden="true" />
        </button>
        <span className="sr-only" role="status" />
      </div>
    </div>
  );
}
