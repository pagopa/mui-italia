import { fireEvent, render, screen } from '../../../test-utils';

import MIChip from '../MIChip';

describe('MIChip', () => {
  it('renders the label', () => {
    render(<MIChip label="Consegnata" />);

    expect(screen.getByText('Consegnata')).toBeInTheDocument();
  });

  it('makes the X a 24×24 target, as the icon frame in the Figma', () => {
    render(<MIChip label="Filtro" onDelete={vi.fn()} deleteIconAriaLabel="Rimuovi filtro" />);
    // jsdom doesn't compute the SVG font size: check the emitted rule (measured in the browser)
    const styles = Array.from(document.head.querySelectorAll('style[data-emotion]'))
      .map((style) => style.textContent)
      .join('')
      .replace(/\s+/g, '');

    expect(screen.getByRole('button', { name: 'Rimuovi filtro' })).toHaveClass(
      'MuiChip-deleteIcon'
    );
    expect(styles).toMatch(/\.MuiChip-deleteIcon\{[^}]*font-size:24px;?[^}]*\}/);
  });

  it('renders the neutral filled chip with the grey background', () => {
    const { container } = render(<MIChip label="Neutral" color="neutral" />);
    const chip = container.querySelector('.MuiChip-root');

    expect(chip).toHaveClass('MuiChip-filled');
    expect(chip).toHaveStyle({ backgroundColor: '#E8EBF1', color: '#0E0F13' });
  });

  it('renders the neutral outlined chip without delete action', () => {
    const { container } = render(<MIChip label="Neutral" color="neutral" variant="outlined" />);
    const chip = container.querySelector('.MuiChip-root');

    expect(chip).toHaveClass('MuiChip-outlined');
    expect(chip).toHaveStyle({ borderColor: '#0E0F13', color: '#0E0F13' });
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('renders the delete action in deletable mode', () => {
    const handleDelete = vi.fn();
    render(<MIChip label="Filtro" onDelete={handleDelete} aria-label="Rimuovi filtro" />);

    fireEvent.click(screen.getByRole('button', { name: 'Rimuovi filtro' }));

    expect(handleDelete).toHaveBeenCalledTimes(1);
  });

  describe('wrapLabel', () => {
    const LONG_LABEL = 'Etichetta molto lunga '.repeat(8).trim();
    const UNBROKEN_LABEL = 'EtichettaSenzaSpaziMoltoLungaChePotrebbeTracimare'.repeat(3);
    const getLabel = (container: HTMLElement) => {
      const label = container.querySelector('.MuiChip-label');
      return label ? getComputedStyle(label) : undefined;
    };

    it.each([
      ['default', undefined],
      ['false', false],
    ])('truncates long labels on a single line by default (%s)', (_, wrapLabel) => {
      const { container } = render(<MIChip label={LONG_LABEL} wrapLabel={wrapLabel} />);
      const style = getLabel(container);

      expect(style?.whiteSpace).toBe('nowrap');
      expect(style?.textOverflow).toBe('ellipsis');
    });

    it.each([LONG_LABEL, UNBROKEN_LABEL])('wraps long labels when wrapLabel is set', (label) => {
      const { container } = render(<MIChip label={label} wrapLabel />);
      const style = getLabel(container);

      expect(style?.whiteSpace).toBe('normal');
      expect(style?.overflowWrap).toBe('anywhere');
    });

    it('wraps long labels in a deletable chip', () => {
      const { container } = render(
        <MIChip label={LONG_LABEL} wrapLabel onDelete={vi.fn()} aria-label="Rimuovi" />
      );

      expect(getLabel(container)?.whiteSpace).toBe('normal');
    });

    it('updates the wrapping when the prop changes', () => {
      const { container, rerender } = render(<MIChip label={LONG_LABEL} wrapLabel />);
      expect(getLabel(container)?.whiteSpace).toBe('normal');

      rerender(<MIChip label={LONG_LABEL} wrapLabel={false} />);
      expect(getLabel(container)?.whiteSpace).toBe('nowrap');
    });

    it('does not forward wrapLabel to the DOM', () => {
      const { container } = render(<MIChip label={LONG_LABEL} wrapLabel />);

      expect(container.querySelector('[wraplabel]')).toBeNull();
    });
  });
});
