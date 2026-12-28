import { MenuList } from '@mui/material';
import { ReactNode } from 'react';
import { MISingleDropdownItem } from '..';
import * as components from '../..';
import * as library from '../../..';
import { fireEvent, render, screen, within } from '../../../test-utils';
import { MISelect } from '../../MISelect';

const renderMenuItem = (ui: ReactNode) => render(<MenuList>{ui}</MenuList>);

describe('MISingleDropdownItem', () => {
  it('is part of the public API, unlike the internal MIPaginationSelect', () => {
    expect(components.MISingleDropdownItem).toBe(MISingleDropdownItem);
    expect(library.MISingleDropdownItem).toBe(MISingleDropdownItem);
    expect('MIPaginationSelect' in library).toBe(false);
  });

  it('works as a direct MISelect option and renders optional content slots', () => {
    const onChange = vi.fn();

    render(
      <MISelect
        label="Organization"
        open
        value="pagopa"
        onChange={onChange}
        options={[
          { value: 'pagopa', label: 'PagoPA' },
          { value: 'agency', label: 'Agenzia delle Entrate' },
        ]}
        renderOptions={(option) => (
          <MISingleDropdownItem
            value={option.value}
            centralSlot={
              <>
                <span>{option.label}</span>
                {option.value === 'pagopa' && <span>Organization description</span>}
              </>
            }
            leftSlot={option.value === 'pagopa' ? <span>Left slot</span> : undefined}
            rightSlot={option.value === 'pagopa' ? <span>Active</span> : undefined}
          />
        )}
      />
    );

    const option = screen.getByRole('option', {
      name: 'PagoPA Organization description Active',
    });

    expect(option).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('combobox', { hidden: true })).toHaveTextContent('PagoPA');
    expect(screen.getByText('Left slot')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('option', { name: 'Agenzia delle Entrate' }));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0].target.value).toBe('agency');
  });

  it('shows the same 2px focus ring as the default options when focused from the keyboard', () => {
    render(
      <MISelect
        label="Organization"
        value=""
        onChange={vi.fn()}
        options={[
          { value: 'pagopa', label: 'PagoPA' },
          { value: 'agency', label: 'Agenzia delle Entrate' },
        ]}
        renderOptions={(option) => (
          <MISingleDropdownItem value={option.value} centralSlot={option.label} />
        )}
      />
    );

    fireEvent.keyDown(screen.getByRole('combobox'), { key: 'ArrowDown' });
    const firstOption = screen.getByRole('option', { name: 'PagoPA' });
    fireEvent.keyDown(firstOption, { key: 'ArrowDown' });
    const secondOption = screen.getByRole('option', { name: 'Agenzia delle Entrate' });

    expect(secondOption).toHaveFocus();
    expect(secondOption).toHaveClass('Mui-focusVisible');
    expect(secondOption).toHaveStyle({ outline: '2px solid #0B3EE3', outlineOffset: '-2px' });
  });

  it('applies the selected state outside a controlled MISelect', () => {
    renderMenuItem(<MISingleDropdownItem value="pagopa" centralSlot="PagoPA" selected />);

    expect(screen.getByRole('menuitem', { name: 'PagoPA' })).toHaveClass('Mui-selected');
  });

  it('shows a decorative icon, not a form control, only for a selected option', () => {
    const { rerender } = renderMenuItem(
      <MISingleDropdownItem
        value="pagopa"
        centralSlot="PagoPA"
        selected
        data-testid="dropdown-item"
      />
    );

    const item = screen.getByTestId('dropdown-item');
    expect(item.querySelector('input')).not.toBeInTheDocument();
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
    expect(screen.getByTestId('CheckBoxIcon')).toHaveAttribute('aria-hidden', 'true');
    expect(item).toHaveAccessibleName('PagoPA');

    rerender(
      <MenuList>
        <MISingleDropdownItem value="pagopa" centralSlot="PagoPA" data-testid="dropdown-item" />
      </MenuList>
    );

    expect(screen.queryByTestId('CheckBoxIcon')).not.toBeInTheDocument();
    expect(screen.getByTestId('dropdown-item')).toHaveStyle({ alignItems: 'center' });
  });

  it('uses selection state injected by MISelect, with no input inside the options', () => {
    const onChange = vi.fn();
    render(
      <MISelect
        label="Organizations"
        open
        multiple
        value={['pagopa']}
        onChange={onChange}
        options={[
          { value: 'pagopa', label: 'PagoPA' },
          { value: 'agency', label: 'Agenzia delle Entrate' },
        ]}
        renderOptions={(option) => (
          <MISingleDropdownItem value={option.value} centralSlot={option.label} />
        )}
      />
    );

    const selectedOption = screen.getByRole('option', { name: 'PagoPA' });
    const unselectedOption = screen.getByRole('option', { name: 'Agenzia delle Entrate' });
    expect(selectedOption).toHaveAttribute('aria-selected', 'true');
    expect(within(selectedOption).getByTestId('CheckBoxIcon')).toHaveAttribute(
      'aria-hidden',
      'true'
    );
    expect(unselectedOption).toHaveAttribute('aria-selected', 'false');
    expect(within(unselectedOption).queryByTestId('CheckBoxIcon')).not.toBeInTheDocument();
    expect(screen.getByRole('listbox').querySelector('input')).not.toBeInTheDocument();

    fireEvent.click(unselectedOption);
    expect(onChange.mock.calls[0][0].target.value).toEqual(['pagopa', 'agency']);
  });

  it('omits side slots when they are not provided and forwards DOM attributes', () => {
    renderMenuItem(
      <MISingleDropdownItem value="pagopa" centralSlot="PagoPA" data-testid="dropdown-item" />
    );

    const option = screen.getByRole('menuitem', { name: 'PagoPA' });

    expect(option).toHaveAttribute('data-testid', 'dropdown-item');
    expect(option.querySelectorAll('span[aria-hidden="true"]')).toHaveLength(0);
    expect(option.children).toHaveLength(1);
  });

  it('renders left, central and right slots in order with custom translated content', () => {
    renderMenuItem(
      <MISingleDropdownItem
        value="pagopa"
        leftSlot={<span>Sinistra</span>}
        centralSlot={<span>Centro</span>}
        rightSlot={<span>Destra</span>}
      />
    );

    const option = screen.getByRole('menuitem', { name: 'Centro Destra' });

    expect(option).toHaveTextContent('SinistraCentroDestra');
    expect(screen.getByText('Sinistra').closest('[aria-hidden="true"]')).toBeInTheDocument();
  });
});
