import { fireEvent, render, screen } from '../../../test-utils';

import MISkipLink from '../MISkipLink';

describe('MISkipLink', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('renders a link to the main content with the default label', () => {
    render(<MISkipLink />);

    const link = screen.getByRole('link', { name: 'Vai al contenuto principale' });
    expect(link).toHaveAttribute('href', '#main-content');
  });

  it('renders the given label and target', () => {
    render(<MISkipLink label="Skip to main content" targetId="content" />);

    expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute(
      'href',
      '#content'
    );
  });

  it('is visually hidden until it receives the focus', () => {
    render(<MISkipLink />);

    const link = screen.getByRole('link');
    expect(link).toHaveStyle({ position: 'absolute', width: '1px', height: '1px' });
  });

  it('moves the focus to the target on click', () => {
    render(
      <>
        <MISkipLink />
        <main id="main-content">Contenuto</main>
      </>
    );

    const main = screen.getByRole('main');
    fireEvent.click(screen.getByRole('link'));

    expect(main).toHaveAttribute('tabindex', '-1');
    expect(main).toHaveFocus();
  });

  it('keeps the tabindex of a target that already has one', () => {
    render(
      <>
        <MISkipLink targetId="content" />
        <div id="content" tabIndex={0}>
          Contenuto
        </div>
      </>
    );

    fireEvent.click(screen.getByRole('link'));

    const content = screen.getByText('Contenuto');
    expect(content).toHaveAttribute('tabindex', '0');
    expect(content).toHaveFocus();
  });

  it('does not add a tabindex to a target that is already focusable', () => {
    render(
      <>
        <MISkipLink targetId="first-action" />
        <button id="first-action">Azione</button>
      </>
    );

    fireEvent.click(screen.getByRole('link'));

    const button = screen.getByRole('button', { name: 'Azione' });
    expect(button).not.toHaveAttribute('tabindex');
    expect(button).toHaveFocus();
  });

  it('calls onClick and does nothing else if the default is prevented', () => {
    const handleClick = vi.fn((event) => event.preventDefault());
    render(
      <>
        <MISkipLink onClick={handleClick} />
        <main id="main-content">Contenuto</main>
      </>
    );

    fireEvent.click(screen.getByRole('link'));

    expect(handleClick).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('main')).not.toHaveFocus();
  });
});
