import { type ReactNode, useState } from 'react';
import { cn } from '@/lib/utils';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowDown01Icon } from '@hugeicons/core-free-icons';

interface CodeToggleProps {
  children: ReactNode;
  title?: string;
  defaultOpen?: boolean;
}

export function CodeToggle({
  children,
  title = 'Show code',
  defaultOpen = false,
}: CodeToggleProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const [immediate, setImmediate] = useState(false);

  return (
    <div className="not-prose border-mdx-accent dark:border-mdx-accent/40 my-6 overflow-hidden rounded-lg border">
      <button
        type="button"
        onClick={(event) => {
          setImmediate(event.detail === 0);
          setIsOpen((open) => !open);
        }}
        className="bg-mdx-accent/40 hover:bg-mdx-accent/60 dark:bg-mdx-accent/15 dark:hover:bg-mdx-accent/22 text-mdx-ink flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left transition-colors"
        aria-expanded={isOpen}
      >
        <span className="font-medium">{title}</span>
        <HugeiconsIcon
          icon={ArrowDown01Icon}
          strokeWidth={2}
          className={cn(
            'size-5 transition-transform ease-out motion-reduce:transition-none',
            isOpen ? 'duration-(--motion-standard)' : 'duration-(--motion-quick)',
            isOpen && '-scale-y-100',
            immediate && 'transition-none'
          )}
        />
      </button>
      <div
        className={cn(
          'grid transition-[grid-template-rows] ease-out motion-reduce:transition-none',
          isOpen ? 'duration-(--motion-standard)' : 'duration-(--motion-quick)',
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
          immediate && 'transition-none'
        )}
        inert={!isOpen}
      >
        <div className="min-h-0 overflow-hidden **:data-pre:mx-3 **:data-pre:my-4">{children}</div>
      </div>
    </div>
  );
}
