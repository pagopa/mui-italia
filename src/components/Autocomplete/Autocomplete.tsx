'use client';

import { MIChip } from '@components/MIChip';
import { MITextField } from '@components/MITextField';
import { Close, KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import { Box, IconButton, Paper, Popper } from '@mui/material';
import type { Theme } from '@mui/material/styles';
import { visuallyHidden } from '@mui/utils';
import {
  ChangeEvent,
  FocusEvent,
  KeyboardEvent,
  MouseEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { filterOptionsInternal } from '../../utils/autocomplete';
import { isMobileDevice } from '../../utils/device';
import { AutocompleteProps, AutocompleteValue, InputChangeReason } from './Autocomplete.types';
import AutocompleteContent from './AutocompleteContent';
import DefaultEmptyState from './DefaultEmptyState';
import MultiSelectChips from './MultiSelectChips';

const defaultGetOptionLabel = <T,>(option: T) => {
  if (typeof option === 'string') {
    return option;
  }
  if (typeof option === 'number' || typeof option === 'boolean') {
    return option.toString();
  }
  if (typeof option === 'object' && option !== null && 'label' in option) {
    if (typeof option.label === 'string') {
      return option.label;
    }
    if (typeof option.label === 'number' || typeof option.label === 'boolean') {
      return option.label.toString();
    }
  }
  throw new Error(
    'Unable to get the label of the option. Try to define your own getOptionLabel method'
  );
};

const Autocomplete = <T, M extends boolean | undefined = false>({
  id,
  options,
  getOptionLabel = defaultGetOptionLabel,
  isOptionEqualToValue = (option, value) => option === value,
  label,
  placeholder,
  multiple = false,
  showSelectionCountOnly = false,
  handleFiltering = filterOptionsInternal,
  disabled = false,
  required = false,
  error = false,
  helperText,
  loading = false,
  noResultsText = 'There are no matches to show',
  slots = {},
  slotProps = {},
  value,
  inputValue,
  renderOption,
  onChange,
  onInputChange,
  sx,
  ...other // all the HTML default properties (i.e. data-testid)
}: AutocompleteProps<T, M>) => {
  const [inputInternalValue, setInputInternalValue] = useState<string>('');
  const [internalValue, setInternalValue] = useState<AutocompleteValue<T, M>>(
    (multiple ? [] : null) as AutocompleteValue<T, M>
  );
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const popperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxRef = useRef<HTMLUListElement>(null);
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const listboxId = `${inputId}-listbox`;

  const currentInputValue = inputValue ?? inputInternalValue;
  const currentValue = value ?? internalValue;
  const {
    startIcon: StartIcon,
    loadingSkeleton: LoadingSkeleton,
    emptyState: EmptyState = DefaultEmptyState,
  } = slots;

  const {
    clearButton: clearButtonProps = { 'aria-label': 'Clear the entered text' },
    toggleButton: toggleButtonProps = {
      hidden: false,
      'open-aria-label': 'Open the dropdown menu',
      'close-aria-label': 'Close the dropdown menu',
    },
    announcementBox: announcementBoxProps = {
      loadingText: 'Loading',
      selectionText: '%s selected',
    },
    selectionBox: selectionBoxProps = { 'aria-label': 'Selected options' },
    selectionChip: selectionChipProps = { 'aria-label': 'Delete %s' },
    textField: textFieldProps = {},
  } = slotProps;

  const filteredOptions = handleFiltering(options, {
    inputValue: currentInputValue,
    getOptionLabel,
  });

  const isCurrentValueAnArray = Array.isArray(currentValue);

  /**
   * if currentValue is an array we set this variable with currentValue,
   * otherwise we set it as [] because it will be not used as the component is not multiple
   * The set as [] is necessary so the type could be Array<T>
   */
  const selectedOptions: Array<T> = isCurrentValueAnArray ? currentValue : [];

  /**
   * if currentValue is an array we set this variable as null
   * because it will be not used as the component is multiple,
   * otherwise we set it as currentValue
   */
  const singleSelectedValue: T | null = isCurrentValueAnArray ? null : (currentValue as T | null);

  const hasSelectedValue = multiple ? selectedOptions.length > 0 : singleSelectedValue !== null;

  const setInputValue = (v: string, reason: InputChangeReason) => {
    // non controlled input
    if (inputValue === undefined) {
      setInputInternalValue(v);
    }
    if (v !== currentInputValue) {
      setActiveIndex(-1);
    }
    onInputChange?.(v, reason);
  };

  const setAutocompleteValue = (v: T | Array<T> | null) => {
    const typedValue = v as AutocompleteValue<T, M>;
    // non controlled autocomplete
    if (value === undefined) {
      setInternalValue(typedValue);
    }
    onChange?.(typedValue);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (disabled) {
      return;
    }

    setInputValue(e.target.value, 'input');
    setIsOpen(true);
  };

  const handleOptionSelect = (option: T) => {
    if (disabled) {
      return;
    }

    if (multiple) {
      const isAlreadySelected = selectedOptions.some((selected) =>
        isOptionEqualToValue(selected, option)
      );

      let newSelectedOptions;
      if (isAlreadySelected) {
        newSelectedOptions = selectedOptions.filter(
          (selected) => !isOptionEqualToValue(selected, option)
        );
      } else {
        newSelectedOptions = [...selectedOptions, option];
      }
      setInputValue('', 'selectOption');
      setAutocompleteValue(newSelectedOptions);
    } else {
      setInputFocus(false);
      setInputValue(getOptionLabel(option), 'selectOption');
      setAutocompleteValue(option);
    }
  };

  const handleChipDelete = (optionToRemove: T) => {
    if (disabled) {
      return;
    }

    if (multiple) {
      const newSelectedOptions = selectedOptions.filter(
        (option) => !isOptionEqualToValue(option, optionToRemove)
      );
      setAutocompleteValue(newSelectedOptions);
      inputRef.current?.focus();
    }
  };

  const setInputFocus = (open: boolean) => {
    if (disabled) {
      return;
    }

    inputRef.current?.focus();
    setIsOpen(open);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (disabled) {
      return;
    }

    if (filteredOptions.length === 0) {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setIsOpen(true);
        setActiveIndex((prev) => (prev < filteredOptions.length - 1 ? prev + 1 : 0));
        break;

      case 'ArrowUp':
        e.preventDefault();
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : filteredOptions.length - 1));
        break;

      case 'Enter':
        e.preventDefault();
        if (activeIndex >= 0 && filteredOptions[activeIndex]) {
          handleOptionSelect(filteredOptions[activeIndex]);
        }
        break;

      case 'Escape':
        e.preventDefault();
        setIsOpen(false);
        setActiveIndex(-1);
        break;

      default:
        break;
    }
  };

  const handleClearValue = () => {
    if (disabled) {
      return;
    }

    setInputValue('', 'clear');
    setAutocompleteValue(multiple ? [] : null);
    setIsOpen(false);
  };

  const handleToggleOpen = (e: MouseEvent<HTMLButtonElement>) => {
    if (disabled) {
      return;
    }

    e.preventDefault();
    e.stopPropagation();
    setIsOpen((prev) => !prev);
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (disabled) {
      return;
    }

    const focusingAnOption = activeIndex !== -1;
    const keepMenuOpen = isOpen && isMobileDevice();
    if (focusingAnOption && keepMenuOpen) {
      return;
    }

    // If the newly focused element isn't in the autocomplete component, we can close the dropdown
    // and deselect the option
    if (
      !containerRef.current?.contains(event.relatedTarget) &&
      !popperRef.current?.contains(event.relatedTarget)
    ) {
      setIsOpen(false);
      setActiveIndex(-1);
    }
  };

  const getStartInputAdornment = () => {
    if (!StartIcon && (!multiple || selectedOptions.length === 0)) {
      return undefined;
    }

    return (
      <>
        {StartIcon && (
          <StartIcon
            sx={{
              color: disabled ? 'text.disabled' : 'text.secondary',
            }}
          />
        )}
        {multiple && selectedOptions.length > 0 && !showSelectionCountOnly && (
          <MultiSelectChips
            selectedOptions={selectedOptions}
            handleChipDelete={handleChipDelete}
            disabled={disabled}
            getOptionLabel={getOptionLabel}
            slotProps={{
              list: { 'aria-label': selectionBoxProps['aria-label'] },
              chip: { 'aria-label': selectionChipProps['aria-label'] },
            }}
          />
        )}
      </>
    );
  };

  const getEndInputAdornment = () => {
    const showClearIcon = (currentInputValue || hasSelectedValue) && !showSelectionCountOnly;
    const showArrowIcon = !toggleButtonProps.hidden;
    const keyboardArrowSx = (theme: Theme) => ({
      width: theme.spacing(3),
      height: theme.spacing(3),
      color: theme.colors.neutral.black,
    });

    if ((!showClearIcon && !showArrowIcon) || disabled) {
      return null;
    }

    return (
      <Box
        sx={(theme) => ({
          display: 'flex',
          alignItems: 'center',
          marginRight: theme.spacing(1.5),
        })}
      >
        {multiple && selectedOptions.length > 0 && showSelectionCountOnly && (
          <MIChip
            label={selectedOptions.length}
            onDelete={handleClearValue}
            disabled={disabled}
            aria-label={selectionChipProps['aria-label']?.replace(
              '%s',
              `${selectedOptions.length}`
            )}
          />
        )}
        {showClearIcon && (
          <IconButton
            size="small"
            onClick={handleClearValue}
            onMouseDown={(e) => e.preventDefault()}
            aria-label={clearButtonProps['aria-label']}
            disabled={disabled}
            sx={(theme) => ({
              padding: 0,
              height: theme.spacing(3),
              width: theme.spacing(3),
            })}
          >
            <Close
              sx={(theme) => ({
                width: '1.1rem',
                height: '1.1rem',
                color: theme.colors.neutral.black,
              })}
            />
          </IconButton>
        )}
        {showArrowIcon && (
          <IconButton
            size="small"
            onClick={handleToggleOpen}
            aria-label={
              isOpen ? toggleButtonProps['close-aria-label'] : toggleButtonProps['open-aria-label']
            }
            disabled={disabled}
            sx={(theme) => ({
              paddingRight: 0.5,
              cursor: 'pointer',
              height: theme.spacing(3),
              width: theme.spacing(3),
            })}
          >
            {isOpen ? (
              <KeyboardArrowUp sx={keyboardArrowSx} />
            ) : (
              <KeyboardArrowDown sx={keyboardArrowSx} />
            )}
          </IconButton>
        )}
      </Box>
    );
  };

  useEffect(() => {
    if (disabled) {
      setIsOpen(false);
      setActiveIndex(-1);
      return;
    }

    if (isOpen && activeIndex >= 0 && listboxRef.current) {
      const optionElement = listboxRef.current.querySelector(
        CSS.escape(`#${listboxId}-option-${activeIndex}`)
      );
      optionElement?.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex, isOpen, disabled, listboxId]);

  return (
    <>
      <Box ref={containerRef} onBlur={handleBlur} sx={{ ...sx, position: 'relative' }} {...other}>
        <MITextField
          id={inputId}
          fullWidth
          inputRef={inputRef}
          value={currentInputValue}
          onChange={handleInputChange}
          onClick={() => setInputFocus(true)}
          onKeyDown={handleKeyDown}
          label={label}
          placeholder={multiple && selectedOptions.length > 0 ? '' : placeholder}
          variant="outlined"
          autoComplete="off"
          disabled={disabled}
          required={required}
          error={error}
          helperText={helperText}
          slotProps={{
            input: {
              startAdornment: getStartInputAdornment(),
              endAdornment: getEndInputAdornment(),
            },
            htmlInput: {
              required: required && !hasSelectedValue,
              role: 'combobox',
              'aria-expanded': isOpen,
              'aria-controls': listboxId,
              'aria-autocomplete': 'list',
              'aria-activedescendant':
                activeIndex >= 0 ? `${listboxId}-option-${activeIndex}` : undefined,
              'aria-haspopup': 'listbox',
              'aria-disabled': disabled,
            },
          }}
          sx={(theme) => ({
            '& .MuiInputBase-root': {
              padding: theme.spacing(0.625),

              paddingLeft: theme.spacing(1.5),
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 1,
              borderRadius: '0.5rem',
              borderWidth: '0.125rem',
              backgroundColor: disabled ? theme.colors.neutral.grey[50] : 'transparent',
            },
            '& .MuiInputBase-input': {
              flex: '1 1 3.75rem',
              minWidth: '3.75rem',
              padding: 0,
              boxSizing: 'border-box',
            },
          })}
          {...textFieldProps}
        />

        <Popper
          id={`${inputId}-popper`}
          ref={popperRef}
          open={isOpen && !disabled}
          anchorEl={containerRef.current}
          keepMounted
          placement="bottom-start"
          modifiers={[
            {
              name: 'flip',
              enabled: true,
              options: {
                altBoundary: true,
                rootBoundary: 'viewport',
                padding: 8,
              },
            },
            {
              name: 'sameWidth',
              enabled: true,
              phase: 'beforeWrite',
              requires: ['computeStyles'],
              fn: ({ state }) => {
                state.styles.popper.width = `${state.rects.reference.width}px`;
              },
            },
            {
              name: 'offset',
              options: {
                // [skidding, distance]
                // skidding: lateral movement (0)
                // distance: distance from the input (es. 8px)
                offset: [0, 8],
              },
            },
          ]}
          style={{ zIndex: 1300 }}
          role="presentation"
        >
          <Paper
            elevation={4}
            variant="elevation"
            sx={{
              maxHeight: '15rem',
              overflowY: 'auto',
            }}
          >
            {filteredOptions.length > 0 && (
              <AutocompleteContent
                multiple={multiple}
                filteredOptions={filteredOptions}
                selectedOptions={currentValue}
                handleOptionSelect={handleOptionSelect}
                listboxId={listboxId}
                listboxRef={listboxRef}
                inputId={inputId}
                activeIndex={activeIndex}
                setActiveIndex={setActiveIndex}
                renderOption={renderOption}
                loading={loading}
                slots={{ loadingSkeleton: LoadingSkeleton }}
                getOptionLabel={getOptionLabel}
                isOptionEqualToValue={isOptionEqualToValue}
              />
            )}
            <Box aria-live="polite" role="status">
              <EmptyState noResultsText={noResultsText} filteredOptions={filteredOptions} />
            </Box>
          </Paper>
        </Popper>
      </Box>

      {/*
        This box is needed to announce the results of search and selection to users with visual impairments.
        It announces the option selected each time user does a selection.
        It announces when options are loaded asynchronously and loading state is needed: it announces when loading is shown and
        when results (or no result) are found.
       */}
      <Box aria-live="polite" role="status" sx={{ ...visuallyHidden }} aria-atomic="true">
        {loading && announcementBoxProps.loadingText}
        {selectedOptions.length > 0 &&
          `${announcementBoxProps.selectionText?.replace(
            '%s',
            selectedOptions.map((opt) => getOptionLabel(opt)).join(', ')
          )}`}
      </Box>
    </>
  );
};

export default Autocomplete;
