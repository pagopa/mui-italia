import { useEffect, useState } from 'react';

import type { MITableProps } from './types';

type TableName = Pick<
  NonNullable<MITableProps<unknown>['desktopTableProps']>,
  'aria-label' | 'aria-labelledby'
>;

/**
 * Makes the desktop table container reachable with the keyboard while the table is wider than it
 * and the container scrolls horizontally. It observes both sizes, because the table grows with its
 * content. The container becomes a region only when the table has a name, since a region needs one.
 * The ref is a callback, so observing starts whenever the container is mounted (for example when
 * the layout switches from mobile to desktop).
 */
export const useScrollableRegion = (tableName?: TableName) => {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    if (!container) {
      setOverflows(false);
      return undefined;
    }

    // 1px of tolerance for subpixel rounding.
    const update = () => setOverflows(container.scrollWidth > container.clientWidth + 1);
    update();

    if (typeof ResizeObserver === 'undefined') {
      return undefined;
    }
    const observer = new ResizeObserver(update);
    observer.observe(container);
    if (container.firstElementChild) {
      observer.observe(container.firstElementChild);
    }
    return () => observer.disconnect();
  }, [container]);

  const ariaLabel = tableName?.['aria-label'];
  const ariaLabelledBy = tableName?.['aria-labelledby'];
  const hasName = ariaLabel !== undefined || ariaLabelledBy !== undefined;
  const regionProps = overflows
    ? {
        tabIndex: 0,
        ...(hasName && {
          role: 'region',
          'aria-label': ariaLabel,
          'aria-labelledby': ariaLabelledBy,
        }),
      }
    : undefined;

  return { ref: setContainer, regionProps };
};
