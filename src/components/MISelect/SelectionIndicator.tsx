'use client';

import {
  Check as CheckIcon,
  CheckBox as CheckBoxIcon,
  CheckBoxOutlineBlank as CheckBoxOutlineBlankIcon,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { createContext, useContext } from 'react';

/**
 * Tells the options rendered by MISelect whether the selection is multiple. A context, not a
 * prop: renderOptions may return any component, and MISelect can't add props to it.
 */
export const MISelectContext = createContext<{ multiple: boolean }>({ multiple: false });

// An explicit `multiple` prop (an option used outside MISelect) wins over the context
export const useSelectMultiple = (multiple?: boolean) => {
  const context = useContext(MISelectContext);
  return multiple ?? context.multiple;
};

// 24px icons, as in the Figma dropdown item (frame of the "check" icon). In px: with the theme
// typography pxToRem(24) is about 27px. Top-aligned with the option content, as in the Figma.
const iconStyles = {
  flex: '0 0 auto',
  alignSelf: 'flex-start',
  fontSize: '24px',
} as const;

const SelectedCheck = styled(CheckIcon)(({ theme }) => ({
  ...iconStyles,
  color: theme.palette.primary.main,
}));

const CheckedBox = styled(CheckBoxIcon)(({ theme }) => ({
  ...iconStyles,
  color: theme.palette.primary.main,
}));

const EmptyBox = styled(CheckBoxOutlineBlankIcon)(({ theme }) => ({
  ...iconStyles,
  color: theme.palette.text.primary,
}));

// Space of the check in the unselected options of a single selection, so the text doesn't move
const CheckPlaceholder = styled('span')({
  ...iconStyles,
  width: '24px',
  height: '24px',
});

type SelectionIndicatorProps = {
  selected?: boolean;
  multiple: boolean;
};

/**
 * Selection indicator of an option: a check mark on the selected option of a single selection
 * (Figma dropdown item, "Selected=True"), a filled or empty box on every option of a multiple
 * selection ("Check" variant). Decorative: aria-selected already tells screen readers the state,
 * and an icon instead of a form control keeps the option free of nested interactive elements.
 */
export const SelectionIndicator = ({ selected, multiple }: SelectionIndicatorProps) => {
  if (multiple) {
    return selected ? <CheckedBox aria-hidden="true" /> : <EmptyBox aria-hidden="true" />;
  }
  return selected ? <SelectedCheck aria-hidden="true" /> : <CheckPlaceholder aria-hidden="true" />;
};
