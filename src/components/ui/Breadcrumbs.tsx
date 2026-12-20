import { Link } from 'react-router-dom';
import { Icon } from './Icon';
import { JsonLd } from './JsonLd';
import { breadcrumbSchema } from '../../data/schema';
import { cn } from '../../lib/utils';

export interface Crumb {
  label: string;
  /** Link target. Omit on the final crumb (current page). */
  to?: string;
}

interface BreadcrumbsProps {
  /** Crumbs excluding Home (Home is added automatically). */
  items: Crumb[];
  /** Current page path, used for the final BreadcrumbList entry. */
  path: string;
  tone?: 'dark' | 'light';
  className?: string;
}

/** Visible breadcrumb trail plus matching BreadcrumbList structured data. */
export function Breadcrumbs({ items, path, tone = 'dark', className }: BreadcrumbsProps) {
  const isLight = tone === 'light';
  const schemaItems = [
    { name: 'Home', path: '/' },
    ...items.map((item, index) => ({
      name: item.label,
      path: item.to ?? (index === items.length - 1 ? path : '/'),
    })),
  ];

  return (
    <>
      <nav aria-label="Breadcrumb" className={cn('w-full', className)}>
        <ol
          className={cn(
            'flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.78rem] font-bold sm:text-[0.82rem]',
            isLight ? 'text-pear/70' : 'text-midnight/60',
          )}
        >
          <li>
            <Link
              to="/"
              className={cn(
                'inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 transition-colors',
                isLight ? 'hover:text-pear' : 'hover:text-midnight',
              )}
            >
              Home
            </Link>
          </li>
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={`${item.label}-${index}`} className="inline-flex items-center gap-1.5">
                <Icon
                  name="ChevronDown"
                  size={13}
                  strokeWidth={2.6}
                  className="-rotate-90 opacity-45"
                />
                {item.to && !isLast ? (
                  <Link
                    to={item.to}
                    className={cn(
                      'rounded-full px-1.5 py-0.5 transition-colors',
                      isLight ? 'hover:text-pear' : 'hover:text-midnight',
                    )}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? 'page' : undefined}
                    className={cn('px-1.5 py-0.5', isLight ? 'text-pear' : 'text-midnight/85')}
                  >
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(schemaItems)} />
    </>
  );
}
