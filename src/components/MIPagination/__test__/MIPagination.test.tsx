import { vi } from 'vitest';

import { createMatchMedia, fireEvent, render } from '../../../test-utils';
import MIPagination from '../MIPagination';

describe('MIPagination', () => {
  afterEach(() => {
    Reflect.deleteProperty(window, 'matchMedia');
  });

  it('does not render when count is 0', () => {
    const { queryByRole, queryByTestId } = render(
      <MIPagination
        page={1}
        count={0}
        itemsPerPageOptions={{ limit: 9, onLimitChange: vi.fn(), options: [9, 12] }}
      />
    );

    expect(queryByRole('navigation')).not.toBeInTheDocument();
    expect(queryByTestId('items-per-page-select')).not.toBeInTheDocument();
  });

  it('renders MIPagination with 110 pages and the first one selected', () => {
    const { getByText, queryByText } = render(<MIPagination page={1} count={110} />);
    expect(getByText('1')).toBeInTheDocument();
    expect(getByText('2')).toBeInTheDocument();
    expect(getByText('3')).toBeInTheDocument();
    expect(getByText('110')).toBeInTheDocument();
    expect(queryByText('4')).not.toBeInTheDocument();
  });

  it('renders MIPagination with 110 pages and the last one selected', () => {
    const { getByText, queryByText } = render(<MIPagination page={110} count={110} />);
    expect(getByText('1')).toBeInTheDocument();
    expect(getByText('108')).toBeInTheDocument();
    expect(getByText('109')).toBeInTheDocument();
    expect(getByText('110')).toBeInTheDocument();
    expect(queryByText('107')).not.toBeInTheDocument();
  });

  it('marks the current page as selected via aria-current', () => {
    const { getByText } = render(<MIPagination page={3} count={5} />);
    expect(getByText('3')).toHaveAttribute('aria-current', 'true');
    expect(getByText('2')).not.toHaveAttribute('aria-current', 'true');
  });

  it('disables the previous button on the first page and the next button on the last page', () => {
    const { getByLabelText, rerender } = render(<MIPagination page={1} count={5} />);
    expect(getByLabelText('Go to previous page')).toBeDisabled();
    expect(getByLabelText('Go to next page')).not.toBeDisabled();

    rerender(<MIPagination page={5} count={5} />);
    expect(getByLabelText('Go to previous page')).not.toBeDisabled();
    expect(getByLabelText('Go to next page')).toBeDisabled();
  });

  it('calls onChange with the clicked page number', () => {
    const handleChange = vi.fn();
    const { getByText } = render(<MIPagination page={1} count={5} onChange={handleChange} />);

    fireEvent.click(getByText('3'));

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith(expect.anything(), 3);
  });

  it('calls onChange with the next and previous page numbers when navigating', () => {
    const handleChange = vi.fn();
    const { getByLabelText } = render(<MIPagination page={3} count={5} onChange={handleChange} />);

    fireEvent.click(getByLabelText('Go to next page'));
    expect(handleChange).toHaveBeenLastCalledWith(expect.anything(), 4);

    fireEvent.click(getByLabelText('Go to previous page'));
    expect(handleChange).toHaveBeenLastCalledWith(expect.anything(), 2);
  });

  it('only renders the navigation buttons and the selected page on mobile', () => {
    window.matchMedia = createMatchMedia(400);
    const { getByText, queryByText, getByLabelText } = render(<MIPagination page={5} count={10} />);

    expect(getByText('5')).toBeInTheDocument();
    expect(getByLabelText('Go to previous page')).toBeInTheDocument();
    expect(getByLabelText('Go to next page')).toBeInTheDocument();
    expect(queryByText('1')).not.toBeInTheDocument();
    expect(queryByText('10')).not.toBeInTheDocument();
  });

  it('navigates on mobile by clicking the next button', () => {
    window.matchMedia = createMatchMedia(400);
    const handleChange = vi.fn();
    const { getByLabelText } = render(<MIPagination page={5} count={10} onChange={handleChange} />);

    fireEvent.click(getByLabelText('Go to next page'));

    expect(handleChange).toHaveBeenCalledWith(expect.anything(), 6);
  });

  it('renders all page numbers on desktop for a small page count', () => {
    const { getByText } = render(<MIPagination page={1} count={5} />);
    ['1', '2', '3', '4', '5'].forEach((page) => {
      expect(getByText(page)).toBeInTheDocument();
    });
  });

  it('wraps the pages below the items per page select when space runs out', () => {
    const { getByRole } = render(
      <MIPagination count={5} itemsPerPageOptions={{ limit: 10, onLimitChange: vi.fn() }} />
    );

    expect(getByRole('navigation').parentElement).toHaveStyle({ flexWrap: 'wrap' });
  });

  describe('itemsPerPageOptions', () => {
    const openSelect = (getByTestId: ReturnType<typeof render>['getByTestId']) =>
      fireEvent.mouseDown(getByTestId('items-per-page-select').querySelector('[role="combobox"]')!);

    it('does not render the items-per-page select when itemsPerPageOptions is not provided', () => {
      const { queryByTestId } = render(<MIPagination page={1} count={110} />);
      expect(queryByTestId('items-per-page-select')).not.toBeInTheDocument();
    });

    it('names the select with the default or translated label, on mobile too', () => {
      window.matchMedia = createMatchMedia(400);
      const itemsPerPageOptions = { limit: 10, onLimitChange: vi.fn() };
      const { getByRole, rerender } = render(
        <MIPagination count={5} itemsPerPageOptions={itemsPerPageOptions} />
      );

      expect(getByRole('combobox', { name: 'Items per page' })).toHaveTextContent('10');

      rerender(
        <MIPagination
          count={5}
          itemsPerPageOptions={{ ...itemsPerPageOptions, label: 'Elementi per pagina' }}
        />
      );

      expect(getByRole('combobox', { name: 'Elementi per pagina' })).toHaveTextContent('10');
    });

    it('keeps ids unique and names distinct with two paginations in the same page', () => {
      const { getAllByRole } = render(
        <>
          <MIPagination
            count={5}
            aria-label="Paginazione notifiche"
            itemsPerPageOptions={{
              limit: 10,
              onLimitChange: vi.fn(),
              label: 'Notifiche per pagina',
            }}
          />
          <MIPagination
            count={5}
            aria-label="Paginazione pagamenti"
            itemsPerPageOptions={{
              limit: 10,
              onLimitChange: vi.fn(),
              label: 'Pagamenti per pagina',
            }}
          />
        </>
      );

      const [first, second] = getAllByRole('combobox');
      expect(first).toHaveAccessibleName('Notifiche per pagina');
      expect(second).toHaveAccessibleName('Pagamenti per pagina');
      const ids = Array.from(document.querySelectorAll('[id]')).map((element) => element.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(document.getElementById('items-per-page-select')).not.toBeInTheDocument();
    });

    it('renders the default options when itemsPerPageOptions.options is not provided', () => {
      const { getByTestId, getByRole } = render(
        <MIPagination
          page={1}
          count={110}
          itemsPerPageOptions={{ limit: 10, onLimitChange: vi.fn() }}
        />
      );

      openSelect(getByTestId);

      ['10', '24', '36'].forEach((option) => {
        expect(getByRole('option', { name: option })).toBeInTheDocument();
      });
    });

    it('renders the custom options passed in itemsPerPageOptions.options', () => {
      const { getByTestId, getByRole, queryByRole } = render(
        <MIPagination
          page={1}
          count={110}
          itemsPerPageOptions={{ options: [5, 15], limit: 5, onLimitChange: vi.fn() }}
        />
      );

      openSelect(getByTestId);

      expect(getByRole('option', { name: '5' })).toBeInTheDocument();
      expect(getByRole('option', { name: '15' })).toBeInTheDocument();
      expect(queryByRole('option', { name: '10' })).not.toBeInTheDocument();
    });

    it('shows the current limit as the selected value', () => {
      const { getByTestId } = render(
        <MIPagination
          page={1}
          count={110}
          itemsPerPageOptions={{ options: [10, 24, 36], limit: 24, onLimitChange: vi.fn() }}
        />
      );

      expect(getByTestId('items-per-page-select')).toHaveTextContent('24');
    });

    it('calls onLimitChange with the selected option', () => {
      const handleLimitChange = vi.fn();
      const { getByTestId, getByRole } = render(
        <MIPagination
          page={1}
          count={110}
          itemsPerPageOptions={{
            options: [10, 24, 36],
            limit: 10,
            onLimitChange: handleLimitChange,
          }}
        />
      );

      openSelect(getByTestId);
      fireEvent.click(getByRole('option', { name: '24' }));

      expect(handleLimitChange).toHaveBeenCalledTimes(1);
      expect(handleLimitChange).toHaveBeenCalledWith(24);
    });

    it('corrects the limit to the first option when the provided limit is not included in the options', () => {
      const handleLimitChange = vi.fn();
      render(
        <MIPagination
          page={1}
          count={110}
          itemsPerPageOptions={{
            options: [10, 24, 36],
            limit: 999,
            onLimitChange: handleLimitChange,
          }}
        />
      );

      expect(handleLimitChange).toHaveBeenCalledWith(10);
    });
  });
});
