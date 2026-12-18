import { fireEvent, render, screen } from '../../../test-utils';

import MISkipLink from '../MISkipLink';

describe('MISkipLink', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('renders a link to the main content with the default label', () => {
    render(<MISkipLink />);

    expect(screen.getByRole('link', { name: 'Vai al contenuto principale' })).toBeInTheDocument();
  });

  it('renders the given label', () => {
    render(<MISkipLink label="Skip to main content" />);

    expect(screen.getByRole('link', { name: 'Skip to main content' })).toBeInTheDocument();
  });

  it('is visually hidden until it receives the focus', () => {
    render(<MISkipLink />);

    const link = screen.getByRole('link');
    expect(link).toHaveStyle({ position: 'fixed', width: '1px', height: '1px' });
  });

  it('moves the focus to the main element on click', () => {
    render(
      <>
        <MISkipLink />
        <main>Contenuto</main>
      </>
    );

    const main = screen.getByRole('main');
    fireEvent.click(screen.getByRole('link'));

    expect(main).toHaveAttribute('tabindex', '-1');
    expect(main).toHaveFocus();
  });

  it('skips the hidden main elements', () => {
    render(
      <>
        <MISkipLink />
        <main hidden>Pagina precedente</main>
        <div hidden>
          <main>Altra pagina</main>
        </div>
        <main>Contenuto</main>
      </>
    );

    fireEvent.click(screen.getByRole('link'));

    expect(screen.getByRole('main')).toHaveTextContent('Contenuto');
    expect(screen.getByRole('main')).toHaveFocus();
  });

  it('keeps the tabindex of a main element that already has one', () => {
    render(
      <>
        <MISkipLink />
        <main tabIndex={0}>Contenuto</main>
      </>
    );

    fireEvent.click(screen.getByRole('link'));

    const main = screen.getByRole('main');
    expect(main).toHaveAttribute('tabindex', '0');
    expect(main).toHaveFocus();
  });

  it('logs an error and keeps the focus if the page has no main element', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    render(
      <>
        <MISkipLink />
        <div>Contenuto</div>
      </>
    );

    const link = screen.getByRole('link');
    link.focus();
    fireEvent.click(link);

    expect(consoleError).toHaveBeenCalledWith('MISkipLink: main element not found in the page');
    expect(link).toHaveFocus();
    consoleError.mockRestore();
  });

  it('calls onClick and does nothing else if the default is prevented', () => {
    const handleClick = vi.fn((event) => event.preventDefault());
    render(
      <>
        <MISkipLink onClick={handleClick} />
        <main>Contenuto</main>
      </>
    );

    fireEvent.click(screen.getByRole('link'));

    expect(handleClick).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('main')).not.toHaveFocus();
  });
});
