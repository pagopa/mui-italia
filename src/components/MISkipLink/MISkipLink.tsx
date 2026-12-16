'use client';

import { styled } from '@mui/material';
import { AnchorHTMLAttributes, forwardRef, MouseEvent } from 'react';

export type MISkipLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'children'> & {
  /** Id of the element that receives the focus, usually the main content (without "#") */
  targetId?: string;
  /** Text of the link, in the language of the page */
  label?: string;
};

// visually hidden until it receives the focus: it stays reachable with the keyboard
const StyledSkipLink = styled('a')(({ theme }) => ({
  // fixed: always in the top left corner of the window, whatever the container of the link is
  position: 'fixed',
  top: theme.spacing(2),
  left: theme.spacing(2),
  zIndex: theme.zIndex.tooltip + 1,
  boxSizing: 'border-box',
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
  '&:focus, &:focus-visible': {
    display: 'inline-flex',
    alignItems: 'center',
    width: 'auto',
    height: 'auto',
    // a long or enlarged label wraps instead of going out of a narrow viewport
    maxWidth: `calc(100% - ${theme.spacing(4)})`,
    whiteSpace: 'normal',
    minHeight: 48,
    margin: 0,
    padding: theme.spacing(1, 2),
    overflow: 'visible',
    clip: 'auto',
    backgroundColor: theme.colors.neutral.black,
    color: theme.colors.neutral.white,
    borderRadius: theme.shape.radius[8],
    fontFamily: theme.typography.fontFamily,
    fontSize: '1rem',
    fontWeight: 600,
    lineHeight: 1.3,
    textDecoration: 'underline',
    outline: `2px solid ${theme.colors.blue[300]}`,
    outlineOffset: 2,
  },
}));

/**
 * Link to skip the repeated blocks of the page (header, menu) and go to the main content. It is visible only when it receives the focus, so it must be the first focusable element of the page.
 */
const MISkipLink = forwardRef<HTMLAnchorElement, MISkipLinkProps>(
  (
    { targetId = 'main-content', label = 'Vai al contenuto principale', onClick, ...props },
    ref
  ) => {
    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
      onClick?.(event);
      const target = document.getElementById(targetId);
      if (event.defaultPrevented || !target) {
        return;
      }
      // the focus is moved to the target, so the next Tab starts from the content
      event.preventDefault();
      // focus() also scrolls the target into view
      target.focus();
      // a target that is not focusable (e.g. main) gets tabindex="-1": it can receive the
      // focus from the link but it stays out of the Tab order. Focusable targets (links,
      // buttons, inputs) are left as they are, so they stay in the Tab order
      if (document.activeElement !== target && !target.hasAttribute('tabindex')) {
        target.setAttribute('tabindex', '-1');
        target.focus();
      }
    };

    return (
      <StyledSkipLink ref={ref} href={`#${targetId}`} onClick={handleClick} {...props}>
        {label}
      </StyledSkipLink>
    );
  }
);

MISkipLink.displayName = 'MISkipLink';

export default MISkipLink;
