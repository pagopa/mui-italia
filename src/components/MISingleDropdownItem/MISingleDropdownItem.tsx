'use client';

import type { SxProps, Theme } from '@mui/material/styles';
import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { SelectionIndicator, useSelectMultiple } from '../MISelect/SelectionIndicator';
import { CentralSlot, LeftSlot, RightSlot, Root } from './styles';

export type MISingleDropdownItemProps = Omit<HTMLAttributes<HTMLLIElement>, 'children'> & {
  value: string | number;
  centralSlot: ReactNode;
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
  disabled?: boolean;
  /**
   * Whether the option is selected. Inside MISelect it comes from MISelect. When it's set (true or
   * false) the item shows the selection indicator; left undefined, no indicator and no space for it.
   */
  selected?: boolean;
  /**
   * Whether the option belongs to a multiple selection: a filled or empty box on every option
   * instead of a check mark on the selected one. Inside MISelect it comes from MISelect; set it
   * only when the item is used on its own.
   */
  multiple?: boolean;
  sx?: SxProps<Theme>;
};

const MISingleDropdownItem = forwardRef<HTMLLIElement, MISingleDropdownItemProps>(
  (
    {
      centralSlot,
      className,
      disabled,
      leftSlot,
      multiple,
      rightSlot,
      selected,
      style,
      sx,
      value,

      ...rootProps
    },
    ref
  ) => {
    const rightContent = rightSlot != null && <RightSlot>{rightSlot}</RightSlot>;
    const isMultiple = useSelectMultiple(multiple);

    return (
      <Root
        {...rootProps}
        ref={ref}
        value={value}
        disabled={disabled}
        selected={selected}
        className={className}
        style={style}
        sx={sx}
      >
        {leftSlot != null && <LeftSlot aria-hidden="true">{leftSlot}</LeftSlot>}
        <>
          <CentralSlot>{centralSlot}</CentralSlot>
          {rightContent}
        </>
        {/* Decorative icons, not a form control: an <input> inside role="option" is a nested
            interactive element (axe nested-interactive), and aria-selected already tells
            screen readers that the option is selected. Only in a selection (MISelect always
            passes selected): an item used as a plain menu entry keeps its whole width */}
        {selected !== undefined && <SelectionIndicator selected={selected} multiple={isMultiple} />}
      </Root>
    );
  }
);

MISingleDropdownItem.displayName = 'MISingleDropdownItem';

export default MISingleDropdownItem;
