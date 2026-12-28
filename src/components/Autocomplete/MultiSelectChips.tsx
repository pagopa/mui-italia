'use client';

import { MIChip } from '@components/MIChip';
import { Box } from '@mui/material';

interface Props<T> {
  selectedOptions: Array<T>;
  getOptionLabel: (option: T) => string;
  disabled?: boolean;
  handleChipDelete: (option: T) => void;
  slotProps: {
    list?: { 'aria-label'?: string };
    chip?: { 'aria-label'?: string };
  };
}

// Here we need a Box with a ‘contents’ display to ensure that the buttons
// are rendered as if they were direct children of the container Box.
// This way, the buttons are positioned correctly within the TextField.
const MultiSelectChips = <T,>({
  selectedOptions,
  getOptionLabel,
  disabled,
  handleChipDelete,
  slotProps,
}: Props<T>) => {
  const getOptionKey = (option: T, index: number): string => {
    const label = getOptionLabel(option);
    return `selected-chip-${index}-${label}`;
  };

  return (
    <Box role="list" {...slotProps.list} sx={{ display: 'contents' }}>
      {selectedOptions.map((option, index) => {
        const label = getOptionLabel(option);
        return (
          <MIChip
            key={getOptionKey(option, index)}
            label={label}
            onDelete={() => handleChipDelete(option)}
            disabled={disabled}
            aria-setsize={selectedOptions.length}
            aria-posinset={index + 1}
            role="listitem"
            deleteIconAriaLabel={slotProps.chip?.['aria-label']?.replace('%s', label)}
          />
        );
      })}
    </Box>
  );
};

export default MultiSelectChips;
