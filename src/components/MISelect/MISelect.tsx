'use client';

import { KeyboardArrowDown } from '@mui/icons-material';
import { Box, type SelectChangeEvent, type SelectProps } from '@mui/material';
import {
  cloneElement,
  forwardRef,
  useId,
  useState,
  type HTMLAttributes,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react';

import { MIChip } from '../MIChip';
import { MIHelperTextError } from '../MIHelperTextError';
import { MIFormControl, MIFormHelperText } from '../MIForm';
import MISelectItem from './MISelectItem';
import { formControlMinWidth, StyledInputLabel, StyledSelect } from './styles';

export type MISelectOption = {
  value: string | number;
  label: ReactNode;
  disabled?: boolean;
  startIcon?: ReactNode;
};

export type MISelectProps = Omit<
  SelectProps,
  | 'autoWidth'
  | 'classes'
  | 'children'
  | 'defaultOpen'
  | 'displayEmpty'
  | 'IconComponent'
  | 'input'
  | 'label'
  | 'MenuProps'
  | 'native'
  | 'SelectDisplayProps'
  | 'variant'
  | 'components'
  | 'componentsProps'
  | 'color'
  | 'renderSuffix'
  | 'rows'
  | 'minRows'
  | 'maxRows'
  | 'endAdornment'
  | 'inputComponent'
  | 'disableInjectingGlobalStyles'
  | 'margin'
  | 'multiline'
  | 'size'
  | 'slots'
  | 'slotProps'
  | 'type'
  | 'disableUnderline'
> & {
  label: ReactNode;
  helperText?: ReactNode;
  options: ReadonlyArray<MISelectOption>;
  renderOptions?: (option: MISelectOption) => ReactElement;
  fullWidth?: boolean;
  /**
   * Accessible name of the button that removes a chip, in multiple selection. It receives the
   * whole option, not just its label: a label can be markup (e.g. `<strong>Comune</strong> di
   * Milano`), which would become "[object Object]" in a string.
   */
  getChipDeleteAriaLabel?: (option: MISelectOption) => string;
};

const renderSelectedChips = (
  selectedValues: unknown,
  options: ReadonlyArray<MISelectOption>,
  onDelete: (value: unknown) => (event: MouseEvent) => void,
  getChipDeleteAriaLabel?: (option: MISelectOption) => string,
  disabled = false
): ReactNode => {
  if (!Array.isArray(selectedValues)) {
    return null;
  }

  const optionsByValue = new Map<unknown, MISelectOption>(
    options.map((option) => [option.value, option])
  );

  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
      {selectedValues.map((value, index) => {
        // A value no longer among the options is shown, and named, by the value itself
        const option = optionsByValue.get(value) ?? {
          value: value as MISelectOption['value'],
          label: String(value),
        };

        return (
          <MIChip
            key={`${String(value)}-${index}`}
            // An option without a label (e.g. content given only through renderOptions) still
            // shows its value, as before
            label={option.label ?? String(value)}
            disabled={disabled}
            aria-label={getChipDeleteAriaLabel?.(option)}
            onMouseDown={(event) => event.stopPropagation()}
            onDelete={disabled ? undefined : onDelete(value)}
          />
        );
      })}
    </Box>
  );
};

// Screen readers read the combobox, not the hidden native input where MUI puts aria-invalid and
// required: the combobox gets both states. aria-invalid is "false" rather than unset, so the
// field isn't announced as invalid before an error is shown.
const getComboboxStateProps = (
  error?: boolean,
  required?: boolean
): HTMLAttributes<HTMLDivElement> => ({
  'aria-invalid': error ? 'true' : 'false',
  'aria-required': required ? 'true' : undefined,
});

const MISelect = forwardRef<HTMLDivElement, MISelectProps>((props, ref) => {
  const generatedLabelId = useId();
  const {
    fullWidth,
    label,
    labelId: providedLabelId,
    helperText,
    'aria-describedby': ariaDescribedBy,
    inputProps,
    options,
    renderOptions,
    renderValue,
    getChipDeleteAriaLabel,
    ...selectProps
  } = props;
  const hasLabel = label != null && label !== false && label !== '';
  const labelId = providedLabelId ?? (hasLabel ? generatedLabelId : undefined);
  const hasHelperText = helperText != null && helperText !== false && helperText !== '';
  const helperTextId = hasHelperText ? `${generatedLabelId}-helper-text` : undefined;
  const describedBy =
    [ariaDescribedBy, inputProps?.['aria-describedby'], helperTextId].filter(Boolean).join(' ') ||
    undefined;
  const isValueControlled = props.value !== undefined;

  // State for uncontrolled multiple select value, this will hold the selected values when the component is not controlled externally.
  const [uncontrolledMultipleValue, setUncontrolledMultipleValue] = useState<Array<unknown>>(() =>
    Array.isArray(props.defaultValue) ? props.defaultValue : []
  );

  const selectValue =
    props.multiple && !isValueControlled ? uncontrolledMultipleValue : props.value;

  const handleChange: NonNullable<SelectProps['onChange']> = (event, child) => {
    if (props.multiple && !isValueControlled && Array.isArray(event.target.value)) {
      setUncontrolledMultipleValue(event.target.value);
    }

    props.onChange?.(event, child);
  };

  const handleChipDelete = (removedValue: unknown) => (event: MouseEvent) => {
    event.stopPropagation();
    if (props.disabled || props.readOnly) {
      return;
    }

    const selectedValues = Array.isArray(selectValue) ? selectValue : [];
    const nextSelectedValues = selectedValues.filter((value) => value !== removedValue);

    if (!isValueControlled) {
      setUncontrolledMultipleValue(nextSelectedValues);
    }

    props.onChange?.(
      {
        target: { name: props.name, value: nextSelectedValues },
      } as SelectChangeEvent<unknown>,
      null
    );
  };
  const resolvedRenderValue =
    renderValue ??
    (props.multiple
      ? (selectedValues: unknown) =>
          renderSelectedChips(
            selectedValues,
            options,
            handleChipDelete,
            getChipDeleteAriaLabel,
            Boolean(props.disabled || props.readOnly)
          )
      : (selectedValue: unknown) =>
          options.find((option) => String(option.value) === String(selectedValue))?.label);

  return (
    <MIFormControl
      disabled={props.disabled}
      error={props.error}
      fullWidth={fullWidth}
      required={props.required}
      sx={fullWidth ? undefined : formControlMinWidth}
    >
      {hasLabel && <StyledInputLabel id={labelId}>{label}</StyledInputLabel>}
      <StyledSelect
        ref={ref}
        {...selectProps}
        aria-describedby={describedBy}
        inputProps={{ ...inputProps, 'aria-describedby': describedBy }}
        value={selectValue}
        label={label}
        labelId={labelId}
        onChange={handleChange}
        renderValue={resolvedRenderValue}
        IconComponent={KeyboardArrowDown}
        SelectDisplayProps={getComboboxStateProps(props.error, props.required)}
      >
        {options.map((option) =>
          renderOptions ? (
            cloneElement(renderOptions(option), { key: option.value })
          ) : (
            <MISelectItem
              key={option.value}
              value={option.value}
              disabled={option.disabled}
              startIcon={option.startIcon}
            >
              {option.label}
            </MISelectItem>
          )
        )}
      </StyledSelect>
      {hasHelperText &&
        (props.error ? (
          <MIHelperTextError id={helperTextId}>{helperText}</MIHelperTextError>
        ) : (
          <MIFormHelperText id={helperTextId}>{helperText}</MIFormHelperText>
        ))}
    </MIFormControl>
  );
});

MISelect.displayName = 'MISelect';

export default MISelect;
