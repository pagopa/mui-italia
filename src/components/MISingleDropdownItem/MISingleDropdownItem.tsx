'use client';

import type { SxProps, Theme } from '@mui/material/styles';
import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { CentralSlot, LeftSlot, RightSlot, Root, SelectedIcon } from './styles';

export type MISingleDropdownItemProps = Omit<HTMLAttributes<HTMLLIElement>, 'children'> & {
  value: string | number;
  centralSlot: ReactNode;
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
  disabled?: boolean;
  selected?: boolean;
  sx?: SxProps<Theme>;
};

const MISingleDropdownItem = forwardRef<HTMLLIElement, MISingleDropdownItemProps>(
  (
    {
      centralSlot,
      className,
      disabled,
      leftSlot,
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
        {/* A decorative icon, not a form control: an <input> inside role="option" is a nested
            interactive element (axe nested-interactive), and aria-selected already tells
            screen readers that the option is selected */}
        {selected && <SelectedIcon aria-hidden="true" />}
      </Root>
    );
  }
);

MISingleDropdownItem.displayName = 'MISingleDropdownItem';

export default MISingleDropdownItem;
