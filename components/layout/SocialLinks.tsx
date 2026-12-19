import { siteConfig } from '@/lib/siteConfig';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { cn } from '@/lib/cn';

interface SocialLinksProps {
  /** Accessible name for the list's <nav> landmark (localized by the caller). */
  label: string;
  className?: string;
}

export function SocialLinks({ label, className }: SocialLinksProps) {
  return (
    <nav aria-label={label} className={className}>
      <ul className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
        {siteConfig.social.map(({ id, url, label: name }) => {
          const accessibleName = `${name.ar} - ${name.en}`;
          return (
            <li key={id}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={accessibleName}
                title={accessibleName}
                className={cn(
                  'flex h-11 w-11 items-center justify-center rounded-full border border-border',
                  'text-text-muted transition-colors hover:border-primary hover:text-primary',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                )}
              >
                <SocialIcon id={id} className="h-5 w-5" />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
