'use client';

import { styled } from '@mui/material';
import { AnchorHTMLAttributes, forwardRef, MouseEvent } from 'react';

export type MISkipLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'children'> & {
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
 * Link to skip the repeated blocks of the page (header, menu) and go to the main content, the `main` element of the page. It is visible only when it receives the focus, so it must be the first focusable element of the page.
 */
const MISkipLink = forwardRef<HTMLAnchorElement, MISkipLinkProps>(
  ({ label = 'Vai al contenuto principale', onClick, ...props }, ref) => {
    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
      onClick?.(event);
      if (event.defaultPrevented) {
        return;
      }
      // the link has no id to point to: the focus is moved to the main element of the page, so the
      // next Tab starts from the content
      event.preventDefault();
      const main = Array.from(document.querySelectorAll('main')).find(
        (element) => !element.closest('[hidden]')
      );
      if (!main) {
        console.error('MISkipLink: main element not found in the page');
        return;
      }
      // main is not focusable: with tabindex="-1" it can receive the focus from the link but it
      // stays out of the Tab order
      if (!main.hasAttribute('tabindex')) {
        main.setAttribute('tabindex', '-1');
      }
      // focus() also scrolls the main content into view
      main.focus();
    };

    return (
      <StyledSkipLink ref={ref} href="#main" onClick={handleClick} {...props}>
        {label}
      </StyledSkipLink>
    );
  }
);

MISkipLink.displayName = 'MISkipLink';

export default MISkipLink;
