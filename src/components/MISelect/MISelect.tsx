'use client';

import { KeyboardArrowDown } from '@mui/icons-material';
import { Box, type SelectChangeEvent, type SelectProps } from '@mui/material';
import { useForkRef, useIsFocusVisible } from '@mui/material/utils';
import { visuallyHidden } from '@mui/utils';
import {
  cloneElement,
  forwardRef,
  useId,
  useMemo,
  useRef,
  useState,
  type FocusEvent,
  type HTMLAttributes,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
  type SyntheticEvent,
} from 'react';

import { MIChip } from '../MIChip';
import { MIHelperTextError } from '../MIHelperTextError';
import { MIFormControl, MIFormHelperText } from '../MIForm';
import MISelectItem from './MISelectItem';
import { MISelectContext } from './SelectionIndicator';
import {
  focusVisibleClassName,
  formControlMinWidth,
  StyledInputLabel,
  StyledSelect,
} from './styles';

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
  /**
   * In multiple selection, shows a single chip with the number of selected values instead of one
   * chip per value, when there are two or more (with one value, its chip). The field keeps its
   * height. Same behavior as the Autocomplete counter. Only with `multiple`, and ignored when
   * `renderValue` is set.
   */
  showSelectionCountOnly?: boolean;
  /**
   * Text read by screen readers for the count chip; the chip shows only the number.
   * Default: `${count} selected`. Translate it in the product, e.g. `${count} stati selezionati`.
   */
  getSelectionCountLabel?: (count: number) => string;
  /**
   * Accessible name of the button that removes every selected value from the count chip.
   * Default: "Delete". Translate it in the product, e.g. `Rimuovi i ${count} stati selezionati`.
   */
  getSelectionCountDeleteAriaLabel?: (count: number) => string;
};

type ChipsOptions = {
  options: ReadonlyArray<MISelectOption>;
  onDelete: (value: unknown) => (event: MouseEvent) => void;
  onDeleteAll: (event: MouseEvent) => void;
  getChipDeleteAriaLabel?: (option: MISelectOption) => string;
  showSelectionCountOnly?: boolean;
  getSelectionCountLabel: (count: number) => string;
  getSelectionCountDeleteAriaLabel?: (count: number) => string;
  disabled: boolean;
};

const defaultSelectionCountLabel = (count: number) => `${count} selected`;

// A click on a chip (or its X) must not open the menu
const stopMouseDown = (event: MouseEvent) => event.stopPropagation();

// One chip with the number of selected values. Screen readers read the full text, not only the
// number ("3 selected"); its X removes every value.
const renderSelectionCountChip = (count: number, chipsOptions: ChipsOptions): ReactNode => (
  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
    <MIChip
      label={
        <>
          <span aria-hidden="true">{count}</span>
          <Box component="span" sx={visuallyHidden}>
            {chipsOptions.getSelectionCountLabel(count)}
          </Box>
        </>
      }
      disabled={chipsOptions.disabled}
      aria-label={chipsOptions.getSelectionCountDeleteAriaLabel?.(count)}
      onMouseDown={stopMouseDown}
      onDelete={chipsOptions.disabled ? undefined : chipsOptions.onDeleteAll}
    />
  </Box>
);

const renderSelectedChips = (selectedValues: unknown, chipsOptions: ChipsOptions): ReactNode => {
  if (!Array.isArray(selectedValues)) {
    return null;
  }
  if (chipsOptions.showSelectionCountOnly && selectedValues.length > 1) {
    return renderSelectionCountChip(selectedValues.length, chipsOptions);
  }

  const optionsByValue = new Map<unknown, MISelectOption>(
    chipsOptions.options.map((option) => [option.value, option])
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
            disabled={chipsOptions.disabled}
            aria-label={chipsOptions.getChipDeleteAriaLabel?.(option)}
            onMouseDown={stopMouseDown}
            onDelete={chipsOptions.disabled ? undefined : chipsOptions.onDelete(value)}
          />
        );
      })}
    </Box>
  );
};

type FocusHandler = (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

// Keyboard focus with the menu closed (Figma "Focus" state): MUI's focus-visible detection, the
// same used by its buttons, sets a class on the field that draws the focus ring. When the menu
// opens the focus moves to the list and the ring goes away.
const useFocusVisibleClass = (
  forwardedRef: Ref<HTMLDivElement>,
  onFocus?: FocusHandler,
  onBlur?: FocusHandler
) => {
  const {
    isFocusVisibleRef,
    onFocus: detectFocusVisible,
    onBlur: detectBlur,
    ref: detectionRef,
  } = useIsFocusVisible();
  const [focusVisible, setFocusVisible] = useState(false);
  const ref = useForkRef(forwardedRef, detectionRef);

  // MUI doesn't blur the field while the menu is open, so the value from the previous focus would
  // survive: when the focus comes back after a mouse click, the ring would show. useIsFocusVisible
  // is a MUI v5 hook (removed in v6): to revisit when the library moves to MUI v6.
  const detectOnEveryFocus = (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    isFocusVisibleRef.current = false;
    detectFocusVisible(event);
    return isFocusVisibleRef.current;
  };

  return {
    ref,
    focusVisible,
    onFocus: (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const visible = detectOnEveryFocus(event);
      // The X of a chip sits inside the field and has its own ring: the field's ring is for the
      // field only.
      setFocusVisible(visible && event.target === event.currentTarget);
      onFocus?.(event);
    },
    onBlur: (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      detectBlur(event);
      setFocusVisible(false);
      onBlur?.(event);
    },
  };
};

const joinClassNames = (...classNames: Array<string | false | undefined>) =>
  classNames.filter(Boolean).join(' ') || undefined;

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

// The menu state: MUI doesn't blur the field when the menu opens, so the focus ring must follow
// the menu too. A product can control it with `open`.
const useMenuOpen = (
  open: boolean | undefined,
  onOpen?: SelectProps['onOpen'],
  onClose?: SelectProps['onClose']
) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return {
    open: open ?? menuOpen,
    onOpen: (event: SyntheticEvent) => {
      setMenuOpen(true);
      onOpen?.(event);
    },
    onClose: (event: SyntheticEvent) => {
      setMenuOpen(false);
      onClose?.(event);
    },
  };
};

// The focus ring of the field: keyboard focus and menu closed
const useFocusRing = (
  ref: Ref<HTMLDivElement>,
  { onFocus, onBlur, open, onOpen, onClose }: Partial<SelectProps>
) => {
  const focusVisible = useFocusVisibleClass(ref, onFocus, onBlur);
  const menu = useMenuOpen(open, onOpen, onClose);

  return {
    ref: focusVisible.ref,
    className: focusVisible.focusVisible && !menu.open ? focusVisibleClassName : undefined,
    onFocus: focusVisible.onFocus,
    onBlur: focusVisible.onBlur,
    onOpen: menu.onOpen,
    onClose: menu.onClose,
  };
};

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
    showSelectionCountOnly,
    getSelectionCountLabel = defaultSelectionCountLabel,
    getSelectionCountDeleteAriaLabel,
    ...selectProps
  } = props;
  const focusRing = useFocusRing(ref, selectProps);
  const rootRef = useRef<HTMLDivElement>(null);
  const selectRef = useForkRef(focusRing.ref, rootRef);
  const multiple = Boolean(props.multiple);
  const selectContext = useMemo(() => ({ multiple }), [multiple]);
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

  // Removes values from a chip's X. The chip goes away with its X: when the X had the focus, the
  // focus goes back to the field instead of falling to the page.
  const removeValues = (event: MouseEvent, nextSelectedValues: Array<unknown>) => {
    event.stopPropagation();
    if (props.disabled || props.readOnly) {
      return;
    }

    const combobox = rootRef.current?.querySelector<HTMLElement>('[role="combobox"]');
    if (
      combobox &&
      combobox !== document.activeElement &&
      combobox.contains(document.activeElement)
    ) {
      combobox.focus();
    }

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
  const handleChipDelete = (removedValue: unknown) => (event: MouseEvent) => {
    const selectedValues = Array.isArray(selectValue) ? selectValue : [];
    removeValues(
      event,
      selectedValues.filter((value) => value !== removedValue)
    );
  };
  const handleDeleteAll = (event: MouseEvent) => removeValues(event, []);

  const resolvedRenderValue =
    renderValue ??
    (props.multiple
      ? (selectedValues: unknown) =>
          renderSelectedChips(selectedValues, {
            options,
            onDelete: handleChipDelete,
            onDeleteAll: handleDeleteAll,
            getChipDeleteAriaLabel,
            showSelectionCountOnly,
            getSelectionCountLabel,
            getSelectionCountDeleteAriaLabel,
            disabled: Boolean(props.disabled || props.readOnly),
          })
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
      <MISelectContext.Provider value={selectContext}>
        <StyledSelect
          {...selectProps}
          ref={selectRef}
          className={joinClassNames(selectProps.className, focusRing.className)}
          onFocus={focusRing.onFocus}
          onBlur={focusRing.onBlur}
          onOpen={focusRing.onOpen}
          onClose={focusRing.onClose}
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
      </MISelectContext.Provider>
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
