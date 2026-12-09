import type { Theme } from '@mui/material/styles';

/**
 * Focus indicator shared by the options of MISelect (MISelectItem and MISingleDropdownItem).
 * The background MUI gives a focused option is too faint (about 1.3:1 with white), so the
 * option gets a 2px ring (WCAG 2.4.7, 1.4.11). It uses MUI's `Mui-focusVisible` class rather
 * than `:focus-visible`, which Safari supports only from 15.4. `outline` stays visible in
 * forced colors mode.
 */
export const optionFocusVisibleStyles = (theme: Theme) => ({
  '&.Mui-focusVisible': {
    outline: `2px solid ${theme.palette.primary.main}`,
    outlineOffset: '-2px',
  },
});
