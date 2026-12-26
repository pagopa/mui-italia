import { createRef } from 'react';
import { MenuItem } from '@mui/material';

import { act, fireEvent, render, screen, within } from '../../../test-utils';

import MISelect, { type MISelectOption } from '../MISelect';

const options: Array<MISelectOption> = [
  { value: '1', label: 'option-1', startIcon: <span data-testid="option-icon" /> },
  { value: '2', label: 'option-2' },
  { value: '3', label: 'option-3' },
];

const openSelect = () => fireEvent.mouseDown(screen.getByRole('combobox'));

describe('MISelect', () => {
  it('associates an external label without rendering an empty floating label', () => {
    const { container } = render(
      <>
        <span id="external-label">Rows per page</span>
        <MISelect label={null} labelId="external-label" options={options} value="1" />
      </>
    );

    expect(screen.getByRole('combobox', { name: 'Rows per page' })).toHaveTextContent('option-1');
    expect(container.querySelector('.MuiInputLabel-root')).not.toBeInTheDocument();
    expect(container.querySelectorAll('#external-label')).toHaveLength(1);
  });

  it.each([false, true])(
    'uses defaultValue for uncontrolled selection with multiple=%s',
    (multiple) => {
      render(
        <MISelect
          label="Select"
          options={options}
          multiple={multiple}
          defaultValue={multiple ? ['1'] : '1'}
        />
      );

      const select = screen.getByRole('combobox');
      expect(select).toHaveTextContent('option-1');
      openSelect();
      fireEvent.click(screen.getByRole('option', { name: 'option-2' }));
      expect(select).toHaveTextContent('option-2');
      if (multiple) {
        expect(select).toHaveTextContent('option-1');
      } else {
        expect(select).not.toHaveTextContent('option-1');
      }
    }
  );

  it('applies sx objects and theme callbacks to the select rather than the form control', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <MISelect
        ref={ref}
        label="Select"
        options={options}
        value="1"
        sx={[{ marginTop: 2 }, (theme) => ({ letterSpacing: theme.spacing(0.5) })]}
      />
    );

    expect(ref.current).toHaveStyle({ marginTop: '16px', letterSpacing: '4px' });
    expect(ref.current?.closest('.MuiFormControl-root')).not.toHaveStyle({ marginTop: '16px' });
  });

  it('has no fixed width and fills the container with fullWidth', () => {
    const ref = createRef<HTMLDivElement>();
    render(<MISelect ref={ref} label="Select" options={options} value="1" fullWidth />);

    expect(ref.current).not.toHaveStyle({ width: '272px' });
    const formControl = ref.current?.closest('.MuiFormControl-root');
    expect(formControl).toHaveStyle({ width: '100%' });
    expect(formControl).not.toHaveStyle({ minWidth: 'min(272px, 100%)' });
  });

  it('keeps a default minimum width without fullWidth that never exceeds the container', () => {
    const ref = createRef<HTMLDivElement>();
    render(<MISelect ref={ref} label="Select" options={options} value="" onChange={vi.fn()} />);

    expect(ref.current).not.toHaveStyle({ width: '272px' });
    expect(ref.current?.closest('.MuiFormControl-root')).toHaveStyle({
      minWidth: 'min(272px, 100%)',
    });
  });

  it('removes right padding from the outlined label notch', () => {
    const { container } = render(
      <MISelect label="Select" options={options} value="1" onChange={vi.fn()} />
    );

    expect(
      container.querySelector('.MuiOutlinedInput-notchedOutline > legend > span')
    ).toBeTruthy();
    const emotionStyles = Array.from(document.head.querySelectorAll('style[data-emotion]'))
      .map((style) => style.textContent)
      .join('');
    expect(emotionStyles).toMatch(/padding-right:\s*0/);
  });

  it('renders helper text inside the form control and associates it with the select', () => {
    const { container } = render(
      <MISelect label="Select" options={options} value="" helperText="Choose your organization" />
    );

    const helper = screen.getByText('Choose your organization');
    expect(helper).toHaveClass('MuiFormHelperText-root');
    expect(helper.closest('.MuiFormControl-root')).toBe(
      screen.getByRole('combobox').closest('.MuiFormControl-root')
    );
    expect(screen.getByRole('combobox')).toHaveAccessibleDescription('Choose your organization');
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-describedby', helper.id);
    expect(container.querySelector('input')).not.toHaveAttribute('helperText');
  });

  it.each([undefined, null, false, ''])('omits empty helper text (%s)', (helperText) => {
    const { container } = render(
      <MISelect label="Select" options={options} value="" helperText={helperText} />
    );

    expect(container.querySelector('.MuiFormHelperText-root')).not.toBeInTheDocument();
    expect(screen.getByRole('combobox')).not.toHaveAttribute('aria-describedby');
  });

  it('renders numeric and rich helper content', () => {
    const { rerender } = render(
      <MISelect label="Select" options={options} value="" helperText={0} />
    );
    expect(screen.getByRole('combobox')).toHaveAccessibleDescription('0');

    rerender(
      <MISelect
        label="Select"
        options={options}
        value=""
        helperText={
          <span>
            <strong>Custom guidance</strong> for this field
          </span>
        }
      />
    );
    expect(screen.getByRole('combobox')).toHaveAccessibleDescription(
      'Custom guidance for this field'
    );
  });

  it('inherits helper error and disabled states from the form control', () => {
    const { rerender } = render(
      <MISelect
        label="Select"
        options={options}
        value=""
        helperText="Selection unavailable"
        error
        disabled
      />
    );
    expect(
      screen.getByText('Selection unavailable').closest('.MuiFormHelperText-root')
    ).toHaveClass('Mui-error', 'Mui-disabled');

    rerender(<MISelect label="Select" options={options} value="" helperText="Select an option" />);
    expect(screen.getByText('Select an option').closest('.MuiFormHelperText-root')).not.toHaveClass(
      'Mui-error'
    );
    expect(screen.getByText('Select an option').closest('.MuiFormHelperText-root')).not.toHaveClass(
      'Mui-disabled'
    );
  });

  it('preserves external descriptions from select and input props', () => {
    render(
      <>
        <p id="external-description">External guidance</p>
        <p id="input-description">Input guidance</p>
        <MISelect
          label="Select"
          options={options}
          value=""
          aria-describedby="external-description"
          inputProps={{ 'aria-describedby': 'input-description', 'data-testid': 'native-input' }}
          helperText="Additional guidance"
        />
      </>
    );
    const helperId = screen.getByText('Additional guidance').id;
    expect(screen.getByRole('combobox')).toHaveAccessibleDescription(
      'External guidance Input guidance Additional guidance'
    );
    expect(screen.getByRole('combobox')).toHaveAttribute(
      'aria-describedby',
      `external-description input-description ${helperId}`
    );
    expect(screen.getByTestId('native-input')).toBeInTheDocument();
  });

  it('keeps helper IDs unique and stable and removes the association when content disappears', () => {
    const { rerender } = render(
      <>
        <MISelect label="First" options={options} value="" helperText="First guidance" />
        <MISelect label="Second" options={options} value="" helperText="Second guidance" />
      </>
    );
    const firstId = screen.getByText('First guidance').id;
    expect(firstId).not.toBe(screen.getByText('Second guidance').id);

    rerender(
      <>
        <MISelect label="First" options={options} value="" helperText="Updated guidance" />
        <MISelect label="Second" options={options} value="" helperText="Second guidance" />
      </>
    );
    expect(screen.getByText('Updated guidance')).toHaveAttribute('id', firstId);
    expect(screen.getByRole('combobox', { name: 'First' })).toHaveAccessibleDescription(
      'Updated guidance'
    );

    rerender(
      <>
        <MISelect label="First" options={options} value="" />
        <MISelect label="Second" options={options} value="" helperText="Second guidance" />
      </>
    );
    expect(screen.queryByText('Updated guidance')).not.toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'First' })).not.toHaveAttribute('aria-describedby');
  });

  it('renders custom option components and selects their values from the keyboard', () => {
    const onChange = vi.fn();
    render(
      <MISelect
        label="Custom select"
        options={options}
        value=""
        onChange={onChange}
        renderOptions={(option) => (
          <MenuItem value={option.value} disabled={option.disabled}>
            <span>{option.label}</span>
            <span> - custom content</span>
          </MenuItem>
        )}
      />
    );

    fireEvent.keyDown(screen.getByRole('combobox'), { key: 'ArrowDown' });
    const firstOption = screen.getByRole('option', { name: 'option-1 - custom content' });
    expect(firstOption).toHaveFocus();
    fireEvent.keyDown(firstOption, { key: 'ArrowDown' });
    const secondOption = screen.getByRole('option', { name: 'option-2 - custom content' });
    expect(secondOption).toHaveFocus();
    fireEvent.keyDown(secondOption, { key: 'Enter' });
    fireEvent.keyUp(secondOption, { key: 'Enter' });

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0].target.value).toBe('2');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('shows a 2px focus ring on the default option focused from the keyboard', () => {
    render(<MISelect label="Select" options={options} value="" onChange={vi.fn()} />);

    fireEvent.keyDown(screen.getByRole('combobox'), { key: 'ArrowDown' });
    const firstOption = screen.getByRole('option', { name: 'option-1' });
    fireEvent.keyDown(firstOption, { key: 'ArrowDown' });
    const secondOption = screen.getByRole('option', { name: 'option-2' });

    expect(secondOption).toHaveFocus();
    expect(secondOption).toHaveClass('Mui-focusVisible');
    expect(secondOption).toHaveStyle({ outline: '2px solid #0B3EE3', outlineOffset: '-2px' });
  });

  it.each([false, true])('preserves disabled options with custom rendering set to %s', (custom) => {
    const onChange = vi.fn();
    render(
      <MISelect
        label="Select"
        options={[
          options[0],
          { value: 'disabled', label: 'Unavailable', disabled: true },
          ...options.slice(1),
        ]}
        value=""
        onChange={onChange}
        renderOptions={
          custom
            ? (option) => (
                <MenuItem value={option.value} disabled={option.disabled}>
                  {option.label}
                </MenuItem>
              )
            : undefined
        }
      />
    );

    openSelect();
    const disabledOption = screen.getByRole('option', { name: 'Unavailable' });
    expect(disabledOption).toHaveAttribute('aria-disabled', 'true');
    expect(screen.getByRole('option', { name: 'option-1' })).toHaveFocus();
    fireEvent.keyDown(screen.getByRole('option', { name: 'option-1' }), { key: 'ArrowDown' });
    expect(screen.getByRole('option', { name: 'option-2' })).toHaveFocus();
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('option', { name: 'option-2' }));
    expect(onChange.mock.calls[0][0].target.value).toBe('2');
  });

  it('uses option labels for chips independently of custom markup and removes them', () => {
    const onChange = vi.fn();
    render(
      <MISelect
        label="Select"
        options={options}
        multiple
        onChange={onChange}
        getChipDeleteAriaLabel={(option) => `Remove ${String(option.label)}`}
        renderOptions={(option) => <MenuItem value={option.value}>Custom: {option.label}</MenuItem>}
      />
    );

    const combobox = screen.getByRole('combobox');
    openSelect();
    fireEvent.click(screen.getByRole('option', { name: 'Custom: option-1' }));
    fireEvent.click(screen.getByRole('option', { name: 'Custom: option-2' }));
    expect(combobox).toHaveTextContent('option-1');
    expect(combobox).toHaveTextContent('option-2');
    expect(combobox).not.toHaveTextContent('Custom:');

    const deleteIcon = within(combobox).getAllByTestId('CloseRoundedIcon')[0];
    expect(deleteIcon).toHaveAttribute('aria-label', 'Remove option-1');
    fireEvent.click(deleteIcon);
    expect(onChange.mock.calls[2][0].target.value).toEqual(['2']);
    expect(combobox).not.toHaveTextContent('option-1');
    expect(combobox).toHaveTextContent('option-2');
  });

  it('shows the value in the chip when the selected option has no label', () => {
    const getChipDeleteAriaLabel = vi.fn((option: MISelectOption) => `Remove ${option.value}`);
    render(
      <MISelect
        label="Select"
        options={[
          { value: 'empty', label: undefined },
          { value: 'null', label: null },
        ]}
        multiple
        value={['empty', 'null']}
        onChange={vi.fn()}
        getChipDeleteAriaLabel={getChipDeleteAriaLabel}
      />
    );

    const combobox = screen.getByRole('combobox');
    expect(within(combobox).getByText('empty')).toBeInTheDocument();
    expect(within(combobox).getByText('null')).toBeInTheDocument();
    // The callback still receives the whole option
    expect(getChipDeleteAriaLabel).toHaveBeenCalledWith({ value: 'empty', label: undefined });
  });

  it('passes the whole option to getChipDeleteAriaLabel, so markup labels get a text name', () => {
    const organizations = [
      { id: 'milano', name: 'Comune di Milano' },
      { id: 'roma', name: 'Comune di Roma' },
    ];
    const getChipDeleteAriaLabel = vi.fn(
      (option: MISelectOption) =>
        `Rimuovi ${organizations.find(({ id }) => id === option.value)?.name}`
    );
    const markupOptions: Array<MISelectOption> = organizations.map(({ id, name }) => ({
      value: id,
      label: <strong>{name}</strong>,
    }));
    render(
      <MISelect
        label="Enti"
        options={markupOptions}
        multiple
        value={['milano', 'removed']}
        onChange={vi.fn()}
        getChipDeleteAriaLabel={getChipDeleteAriaLabel}
      />
    );

    const deleteIcons = within(screen.getByRole('combobox')).getAllByTestId('CloseRoundedIcon');
    expect(deleteIcons[0]).toHaveAttribute('aria-label', 'Rimuovi Comune di Milano');
    expect(getChipDeleteAriaLabel).toHaveBeenCalledWith(markupOptions[0]);
    // A value no longer among the options gets a fallback option with the value as label
    expect(getChipDeleteAriaLabel).toHaveBeenCalledWith({ value: 'removed', label: 'removed' });
    expect(deleteIcons[0].getAttribute('aria-label')).not.toContain('[object Object]');
  });

  it('supports numeric option values', () => {
    const onChange = vi.fn();
    render(
      <MISelect
        label="Items per page"
        options={[
          { value: 10, label: 'Ten items' },
          { value: 20, label: 'Twenty items' },
        ]}
        value={10}
        onChange={onChange}
      />
    );

    expect(screen.getByRole('combobox')).toHaveTextContent('Ten items');
    openSelect();
    fireEvent.click(screen.getByRole('option', { name: 'Twenty items' }));
    expect(onChange.mock.calls[0][0].target.value).toBe(20);
  });

  it('uses the option label for the selected value independently of custom option content', () => {
    render(
      <MISelect
        label="Select"
        options={options}
        value="2"
        renderOptions={(option) => <MenuItem value={option.value}>Custom: {option.label}</MenuItem>}
      />
    );

    expect(screen.getByRole('combobox')).toHaveTextContent('option-2');
    expect(screen.getByRole('combobox')).not.toHaveTextContent('Custom:');
  });

  it('preserves MUI string matching for numeric values in single selection', () => {
    render(<MISelect label="Select" options={[{ value: 2, label: 'Two' }]} value="2" />);

    expect(screen.getByRole('combobox')).toHaveTextContent('Two');
  });

  it('allows renderValue to override the label of a single selection', () => {
    render(
      <MISelect
        label="Select"
        options={options}
        value="2"
        renderValue={() => 'Custom selected label'}
      />
    );

    expect(screen.getByRole('combobox')).toHaveTextContent('Custom selected label');
    expect(screen.getByRole('combobox')).not.toHaveTextContent('option-2');
  });

  it('supports an empty options array', () => {
    render(<MISelect label="Empty select" options={[]} value="" />);

    openSelect();
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    expect(screen.queryByRole('option')).not.toBeInTheDocument();
  });

  it('updates selected chip labels when options change', () => {
    const { rerender } = render(
      <MISelect label="Select" options={options} multiple value={['1']} />
    );
    expect(screen.getByRole('combobox')).toHaveTextContent('option-1');

    rerender(
      <MISelect
        label="Select"
        options={[{ value: '1', label: 'Translated label' }]}
        multiple
        value={['1']}
      />
    );

    expect(screen.getByRole('combobox')).toHaveTextContent('Translated label');
    expect(screen.getByRole('combobox')).not.toHaveTextContent('option-1');
  });

  it('renders the selected value', () => {
    render(<MISelect label="Select" options={options} value="2" onChange={vi.fn()} />);

    expect(screen.getByRole('combobox')).toHaveTextContent('option-2');
  });

  it('renders and associates the label when provided as a prop', () => {
    render(<MISelect label="label" options={options} value="" onChange={vi.fn()} />);

    expect(screen.getByRole('combobox', { name: 'label' })).toBeInTheDocument();
    expect(screen.getByLabelText('label')).toBeInTheDocument();
  });

  it('renders the KeyboardArrowDown icon', () => {
    render(<MISelect label="Select" options={options} value="" onChange={vi.fn()} />);

    expect(screen.getByTestId('KeyboardArrowDownIcon')).toBeInTheDocument();
  });

  it('opens the menu and shows the options', () => {
    render(<MISelect label="Select" options={options} value="" onChange={vi.fn()} />);

    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();

    openSelect();

    const listbox = screen.getByRole('listbox');
    expect(within(listbox).getAllByRole('option')).toHaveLength(3);
    expect(within(listbox).getByRole('option', { name: 'option-1' })).toBeInTheDocument();
  });

  it('supports an optional start icon on select items', () => {
    render(<MISelect label="Select" options={options} open value="1" onChange={vi.fn()} />);

    const listbox = screen.getByRole('listbox');
    const firstOption = within(listbox).getByRole('option', { name: 'option-1' });
    const secondOption = within(listbox).getByRole('option', { name: 'option-2' });

    expect(within(firstOption).getByTestId('option-icon')).toBeInTheDocument();
    expect(within(secondOption).queryByTestId('option-icon')).not.toBeInTheDocument();
  });

  it('updates aria-expanded when the menu opens', () => {
    render(<MISelect label="Select" options={options} value="" onChange={vi.fn()} />);

    const combobox = screen.getByRole('combobox');
    expect(combobox).toHaveAttribute('aria-expanded', 'false');

    openSelect();

    expect(combobox).toHaveAttribute('aria-expanded', 'true');
  });

  it.each(['ArrowDown', 'ArrowUp', 'Enter', ' '])('opens the menu with the "%s" key', (key) => {
    const onOpen = vi.fn();
    render(
      <MISelect label="Select" options={options} value="" onChange={vi.fn()} onOpen={onOpen} />
    );

    fireEvent.keyDown(screen.getByRole('combobox'), { key });

    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('renders the menu open when controlled with the open prop', () => {
    render(<MISelect label="Select" options={options} open value="" onChange={vi.fn()} />);

    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('does not open when readOnly', () => {
    const onOpen = vi.fn();
    render(
      <MISelect
        label="Select"
        options={options}
        readOnly
        value="1"
        onChange={vi.fn()}
        onOpen={onOpen}
      />
    );

    openSelect();
    fireEvent.keyDown(screen.getByRole('combobox'), { key: 'ArrowDown' });

    expect(onOpen).not.toHaveBeenCalled();
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('calls onChange with the selected value', () => {
    const onChange = vi.fn();
    render(<MISelect label="Select" options={options} value="" onChange={onChange} />);

    openSelect();
    fireEvent.click(screen.getByRole('option', { name: 'option-3' }));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0].target.value).toBe('3');
  });

  it('calls onOpen and onClose', () => {
    const onOpen = vi.fn();
    const onClose = vi.fn();
    render(
      <MISelect
        label="Select"
        options={options}
        value=""
        onChange={vi.fn()}
        onOpen={onOpen}
        onClose={onClose}
      />
    );

    openSelect();
    expect(onOpen).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('option', { name: 'option-1' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('supports multiple selection', () => {
    const onChange = vi.fn();
    render(
      <MISelect label="Select" options={options} multiple value={['1', '2']} onChange={onChange} />
    );

    const combobox = screen.getByRole('combobox');
    const getDisplayedChip = (label: string) =>
      within(combobox).queryByText(label)?.closest('.MuiChip-root') ?? null;

    expect(getDisplayedChip('option-1')).toBeInTheDocument();
    expect(getDisplayedChip('option-2')).toBeInTheDocument();

    openSelect();
    fireEvent.click(screen.getByRole('option', { name: 'option-3' }));

    expect(screen.getByRole('listbox')).toHaveAttribute('aria-multiselectable', 'true');
    expect(onChange.mock.calls[0][0].target.value).toEqual(['1', '2', '3']);
    expect(getDisplayedChip('option-1')).toBeInTheDocument();
    expect(getDisplayedChip('option-2')).toBeInTheDocument();
  });

  it('removes a selected chip and emits the updated value', () => {
    const onChange = vi.fn();
    render(
      <MISelect
        label="Select"
        options={options}
        multiple
        name="multi-select"
        onChange={onChange}
        getChipDeleteAriaLabel={(option) => `Remove ${String(option.label)}`}
      />
    );

    const combobox = screen.getByRole('combobox');
    const getDisplayedChip = (label: string) =>
      within(combobox).queryByText(label)?.closest('.MuiChip-root') ?? null;

    openSelect();
    fireEvent.click(screen.getByRole('option', { name: 'option-1' }));
    fireEvent.click(screen.getByRole('option', { name: 'option-2' }));

    expect(getDisplayedChip('option-1')).toBeInTheDocument();
    expect(getDisplayedChip('option-2')).toBeInTheDocument();

    const deleteIcon = within(combobox).getAllByTestId('CloseRoundedIcon')[0];
    expect(deleteIcon).toHaveAttribute('aria-label', 'Remove option-1');
    fireEvent.click(deleteIcon);

    expect(onChange.mock.calls[2][0].target.value).toEqual(['2']);
    expect(onChange.mock.calls[2][0].target.name).toBe('multi-select');
    expect(getDisplayedChip('option-1')).not.toBeInTheDocument();
    expect(getDisplayedChip('option-2')).toBeInTheDocument();
  });

  it('supports a custom renderValue prop', () => {
    render(
      <MISelect
        label="Select"
        options={options}
        multiple
        value={['1', '2']}
        onChange={vi.fn()}
        renderValue={(selected) => `${(selected as Array<string>).length} selected`}
      />
    );

    expect(screen.getByRole('combobox')).toHaveTextContent('2 selected');
  });

  it('does not open when disabled', () => {
    const onOpen = vi.fn();
    const { container } = render(
      <MISelect
        label="Select"
        options={options}
        disabled
        value=""
        onChange={vi.fn()}
        onOpen={onOpen}
      />
    );

    const combobox = screen.getByRole('combobox');
    expect(combobox).toHaveAttribute('aria-disabled', 'true');
    expect(container.querySelector('.MuiInputBase-root')).toHaveStyle({
      backgroundColor: '#F4F5F8',
    });

    openSelect();

    expect(onOpen).not.toHaveBeenCalled();
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('applies the error state', () => {
    const { container } = render(
      <MISelect
        label="Select"
        options={options}
        error
        value=""
        onChange={vi.fn()}
        helperText="Selection unavailable"
      />
    );

    expect(container.querySelector('.MuiInputBase-root')).toHaveClass('Mui-error');
    expect(container.querySelector('input')).toHaveAttribute('aria-invalid', 'true');
    expect(
      screen.getByText('Selection unavailable').parentElement?.querySelector('svg')
    ).toHaveAttribute('aria-hidden', 'true');
  });

  it('is 48px high, as in the Figma Select component', () => {
    const ref = createRef<HTMLDivElement>();
    render(<MISelect ref={ref} label="Select" options={options} value="1" onChange={vi.fn()} />);

    expect(ref.current).toHaveStyle({ minHeight: '48px', padding: '11px 12px' });
  });

  it('puts the label of an empty field where the value goes, centered in the 48px field', () => {
    const { rerender } = render(
      <MISelect label="Select" options={options} value="" onChange={vi.fn()} />
    );
    const label = screen.getByText('Select', { selector: 'label' });

    expect(label).toHaveStyle({ transform: 'translate(12px, 12px) scale(1)' });

    rerender(<MISelect label="Select" options={options} value="1" onChange={vi.fn()} />);

    // With a value the label moves onto the border, as MUI does
    expect(label).toHaveStyle({ transform: 'translate(14px, -9px) scale(0.75)' });
  });

  it('colors only the border and the message in error, as in the Figma', () => {
    const { container } = render(
      <MISelect
        label="Select"
        options={options}
        error
        value="1"
        onChange={vi.fn()}
        helperText="Selection unavailable"
      />
    );

    expect(screen.getByText('Select', { selector: 'label' })).toHaveStyle({ color: '#555C70' });
    expect(container.querySelector('.MuiSelect-select')).toHaveStyle({ color: '#0E0F13' });
    expect(screen.getByText('Selection unavailable').closest('p')).toHaveStyle({
      color: '#D13333',
    });
  });

  // jsdom doesn't resolve these selectors against MUI's own styles: check the emitted rules
  const emittedStyles = () =>
    Array.from(document.head.querySelectorAll('style[data-emotion]'))
      .map((style) => style.textContent)
      .join('')
      .replace(/\s+/g, '');

  it('shows a dark arrow, primary when focused or open, and dark in error until it opens', () => {
    render(<MISelect label="Select" options={options} value="1" onChange={vi.fn()} />);
    const styles = emittedStyles();

    expect(styles).toMatch(/\.MuiSelect-icon\{color:#0E0F13;?\}/);
    // Focused (not in error) or open: primary. In error the arrow is primary only when open.
    expect(styles).toMatch(
      /\.Mui-focused:not\(\.Mui-error\)\.MuiSelect-icon,[^{]*\.MuiSelect-iconOpen\{color:#0B3EE3;?\}/
    );
    expect(styles).not.toMatch(/\.Mui-error\.MuiSelect-icon\{color:#0B3EE3/);
  });

  it('keeps the label grey in error, also with the focus', () => {
    render(<MISelect label="Select" options={options} error value="1" onChange={vi.fn()} />);

    expect(emittedStyles()).toMatch(
      /\.MuiInputLabel-root\.Mui-error,[^{]*\.MuiInputLabel-root\.Mui-error\.Mui-focused\{color:#555C70;?\}/
    );
  });

  it('darkens the border on hover, except in error, focus and disabled', () => {
    render(<MISelect label="Select" options={options} value="1" onChange={vi.fn()} />);

    expect(emittedStyles()).toMatch(
      /:hover:not\(\.Mui-focused\):not\(\.Mui-error\):not\(\.Mui-disabled\)\.MuiOutlinedInput-notchedOutline\{border-color:#2B2E38;?\}/
    );
  });

  it('shows a focus ring only with the keyboard focus and the menu closed', () => {
    const ref = createRef<HTMLDivElement>();
    render(<MISelect ref={ref} label="Select" options={options} value="1" onChange={vi.fn()} />);
    const combobox = screen.getByRole('combobox');

    // Focus from the keyboard: ring. (No ring after a click: jsdom matches :focus-visible on
    // every focus, so that case is checked in the browser, in Storybook.)
    fireEvent.keyDown(document.body, { key: 'Tab' });
    act(() => combobox.focus());
    expect(ref.current).toHaveClass('MISelect-focusVisible');

    // Menu open: the focus moves to the list, no ring
    fireEvent.keyDown(combobox, { key: 'ArrowDown' });
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    expect(ref.current).not.toHaveClass('MISelect-focusVisible');

    // Closed with Esc: the focus is back on the field, with the ring
    fireEvent.keyDown(screen.getByRole('listbox'), { key: 'Escape' });
    expect(combobox).toHaveFocus();
    expect(ref.current).toHaveClass('MISelect-focusVisible');

    const styles = emittedStyles();
    expect(styles).toMatch(
      /\.MISelect-focusVisible\{outline:2pxsolid#3C65E9;outline-offset:2px;?\}/
    );
    expect(styles).toMatch(/\.MISelect-focusVisible\.Mui-error\{outline-color:#FF4040;?\}/);
  });

  it('hides the focus ring when the focus comes back after choosing an option with the mouse', () => {
    const ref = createRef<HTMLDivElement>();
    render(<MISelect ref={ref} label="Select" options={options} value="1" onChange={vi.fn()} />);
    const combobox = screen.getByRole('combobox');

    fireEvent.keyDown(document.body, { key: 'Tab' });
    act(() => combobox.focus());
    fireEvent.keyDown(combobox, { key: 'ArrowDown' });

    // The browser doesn't match :focus-visible when the focus comes back after a click
    const { matches: originalMatches } = Element.prototype;
    const matches = vi.spyOn(Element.prototype, 'matches').mockImplementation(function (
      this: Element,
      selector: string
    ) {
      return selector !== ':focus-visible' && originalMatches.call(this, selector);
    });
    try {
      fireEvent.mouseDown(document.body);
      fireEvent.click(screen.getByRole('option', { name: 'option-2' }));
    } finally {
      matches.mockRestore();
    }

    expect(combobox).toHaveFocus();
    expect(ref.current).not.toHaveClass('MISelect-focusVisible');
  });

  it('leaves the focus ring to the X when a chip is focused from the keyboard', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <MISelect
        ref={ref}
        label="Select"
        options={options}
        multiple
        value={['1', '2']}
        onChange={vi.fn()}
        getChipDeleteAriaLabel={(option) => `Remove ${String(option.label)}`}
      />
    );
    const combobox = screen.getByRole('combobox');

    fireEvent.keyDown(document.body, { key: 'Tab' });
    act(() => combobox.focus());
    expect(ref.current).toHaveClass('MISelect-focusVisible');

    fireEvent.keyDown(combobox, { key: 'Tab' });
    act(() => screen.getByRole('button', { name: 'Remove option-1' }).focus());
    expect(ref.current).not.toHaveClass('MISelect-focusVisible');
  });

  it('calls the onFocus and onBlur passed by the product', () => {
    const onFocus = vi.fn();
    const onBlur = vi.fn();
    render(
      <MISelect
        label="Select"
        options={options}
        value="1"
        onChange={vi.fn()}
        onFocus={onFocus}
        onBlur={onBlur}
      />
    );
    const combobox = screen.getByRole('combobox');

    act(() => combobox.focus());
    act(() => combobox.blur());
    expect(onFocus).toHaveBeenCalledTimes(1);
    expect(onBlur).toHaveBeenCalledTimes(1);
  });

  it('marks the selected default option with a check mark, or with boxes in a multiple selection', () => {
    const { unmount } = render(
      <MISelect label="Select" options={options} value="2" onChange={vi.fn()} open />
    );

    const selectedOption = screen.getByRole('option', { name: 'option-2' });
    expect(within(selectedOption).getByTestId('CheckIcon')).toHaveAttribute('aria-hidden', 'true');
    expect(
      within(screen.getByRole('option', { name: 'option-1' })).queryByTestId('CheckIcon')
    ).not.toBeInTheDocument();
    unmount();

    render(
      <MISelect label="Select" options={options} value={['2']} multiple onChange={vi.fn()} open />
    );

    expect(
      within(screen.getByRole('option', { name: 'option-2' })).getByTestId('CheckBoxIcon')
    ).toHaveAttribute('aria-hidden', 'true');
    expect(
      within(screen.getByRole('option', { name: 'option-1' })).getByTestId(
        'CheckBoxOutlineBlankIcon'
      )
    ).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('listbox').querySelector('input')).not.toBeInTheDocument();
  });

  describe('showSelectionCountOnly', () => {
    const statusOptions: Array<MISelectOption> = [
      { value: 'delivered', label: 'Consegnata' },
      { value: 'deposited', label: 'Depositata' },
      { value: 'cancelled', label: 'Annullata' },
    ];

    it('shows the chip of the only selected value', () => {
      render(
        <MISelect
          label="Stato"
          multiple
          showSelectionCountOnly
          options={statusOptions}
          value={['delivered']}
          onChange={vi.fn()}
        />
      );

      expect(within(screen.getByRole('combobox')).getByText('Consegnata')).toBeInTheDocument();
    });

    it('shows one chip with the count from two values, read with a translatable text', () => {
      const { rerender } = render(
        <MISelect
          label="Stato"
          multiple
          showSelectionCountOnly
          options={statusOptions}
          value={['delivered', 'deposited', 'cancelled']}
          onChange={vi.fn()}
        />
      );
      const combobox = screen.getByRole('combobox');

      expect(within(combobox).queryByText('Consegnata')).not.toBeInTheDocument();
      expect(within(combobox).getByText('3')).toHaveAttribute('aria-hidden', 'true');
      expect(within(combobox).getByText('3 selected')).toBeInTheDocument();

      rerender(
        <MISelect
          label="Stato"
          multiple
          showSelectionCountOnly
          options={statusOptions}
          value={['delivered', 'deposited', 'cancelled']}
          onChange={vi.fn()}
          getSelectionCountLabel={(count) => `${count} stati selezionati`}
          getSelectionCountDeleteAriaLabel={(count) => `Rimuovi i ${count} stati selezionati`}
        />
      );

      expect(within(combobox).getByText('3 stati selezionati')).toBeInTheDocument();
      expect(within(combobox).getByTestId('CloseRoundedIcon')).toHaveAttribute(
        'aria-label',
        'Rimuovi i 3 stati selezionati'
      );
    });

    it('removes every selected value with the X of the count chip', () => {
      const onChange = vi.fn();
      render(
        <MISelect
          label="Stato"
          name="status"
          multiple
          showSelectionCountOnly
          options={statusOptions}
          defaultValue={['delivered', 'deposited']}
          onChange={onChange}
        />
      );
      const combobox = screen.getByRole('combobox');

      fireEvent.click(within(combobox).getByTestId('CloseRoundedIcon'));

      expect(onChange.mock.calls[0][0].target).toEqual({ name: 'status', value: [] });
      expect(within(combobox).queryByTestId('CloseRoundedIcon')).not.toBeInTheDocument();
    });

    it('names the X "Delete" when the product gives no name', () => {
      render(
        <MISelect
          label="Stato"
          multiple
          showSelectionCountOnly
          options={statusOptions}
          value={['delivered', 'deposited']}
          onChange={vi.fn()}
        />
      );

      expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument();
    });

    it('has no X when the field is disabled', () => {
      render(
        <MISelect
          label="Stato"
          multiple
          disabled
          showSelectionCountOnly
          options={statusOptions}
          value={['delivered', 'deposited']}
          onChange={vi.fn()}
        />
      );

      expect(within(screen.getByRole('combobox')).getByText('2 selected')).toBeInTheDocument();
      expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    it('moves the focus back to the field when the X removes every value from the keyboard', () => {
      const onChange = vi.fn();
      render(
        <MISelect
          label="Stato"
          multiple
          showSelectionCountOnly
          options={statusOptions}
          defaultValue={['delivered', 'deposited']}
          onChange={onChange}
          getSelectionCountDeleteAriaLabel={(count) => `Rimuovi i ${count} stati selezionati`}
        />
      );
      const removeAll = screen.getByRole('button', { name: 'Rimuovi i 2 stati selezionati' });

      act(() => removeAll.focus());
      fireEvent.keyDown(removeAll, { key: 'Enter' });

      expect(onChange.mock.calls[0][0].target.value).toEqual([]);
      expect(screen.getByRole('combobox')).toHaveFocus();
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });
  });

  it("moves the focus back to the field when a chip's X removes it from the keyboard", () => {
    render(
      <MISelect
        label="Select"
        options={options}
        multiple
        defaultValue={['1', '2']}
        onChange={vi.fn()}
        getChipDeleteAriaLabel={(option) => `Remove ${String(option.label)}`}
      />
    );
    const remove = screen.getByRole('button', { name: 'Remove option-1' });

    act(() => remove.focus());
    fireEvent.keyDown(remove, { key: 'Enter' });

    expect(screen.queryByRole('button', { name: 'Remove option-1' })).not.toBeInTheDocument();
    expect(screen.getByRole('combobox')).toHaveFocus();
  });

  it('forwards the name and required props to the native input', () => {
    const { container } = render(
      <MISelect
        label="Required field"
        options={options}
        name="my-select"
        required
        value="1"
        onChange={vi.fn()}
      />
    );

    const input = container.querySelector('input');
    expect(input).toHaveAttribute('name', 'my-select');
    expect(input).toHaveValue('1');
    expect(input).toBeRequired();
    expect(screen.getByText('Required field').closest('label')).toHaveClass('Mui-required');
  });

  it('exposes the error and required states on the combobox read by screen readers', () => {
    const { rerender } = render(
      <MISelect label="Status" options={options} value="" onChange={vi.fn()} />
    );
    const combobox = screen.getByRole('combobox', { name: 'Status' });

    expect(combobox).toHaveAttribute('aria-invalid', 'false');
    expect(combobox).not.toHaveAttribute('aria-required');

    rerender(
      <MISelect
        label="Status"
        options={options}
        value=""
        onChange={vi.fn()}
        required
        error
        helperText="Choose a status"
      />
    );

    expect(combobox).toHaveAttribute('aria-invalid', 'true');
    expect(combobox).toHaveAttribute('aria-required', 'true');
    expect(combobox).toHaveAccessibleDescription('Choose a status');
  });

  it.each([{}, { name: 'page-size' }, { id: 'page-size' }])(
    // With a name or an id MUI points aria-labelledby to the field itself: by the accname
    // spec (and in Chrome) the field's own aria-label is then used, not its value
    'keeps the aria-label name without a label, also with %o',
    (extraProps) => {
      render(
        <MISelect
          label={null}
          options={options}
          value="1"
          onChange={vi.fn()}
          inputProps={{ 'aria-label': 'Page size' }}
          {...extraProps}
        />
      );

      expect(screen.getByRole('combobox')).toHaveAccessibleName('Page size');
    }
  );

  it('forwards the ref to the root element', () => {
    const ref = createRef<HTMLDivElement>();
    render(<MISelect label="Select" options={options} ref={ref} value="" onChange={vi.fn()} />);

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveClass('MuiInputBase-root');
  });

  it('has the correct displayName', () => {
    expect(MISelect.displayName).toBe('MISelect');
  });
});
