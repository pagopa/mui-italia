import { fireEvent, render, screen } from '../../../test-utils';

import CodeInput from '../CodeInput';

describe('CodeInput', () => {
  it('replaces the current code when a full code is pasted', () => {
    const handleChange = vi.fn();
    render(<CodeInput label="Code" length={5} value="00000" onChange={handleChange} />);

    fireEvent.paste(screen.getByRole('textbox', { name: 'Code' }), {
      clipboardData: { getData: () => ' 12345 ' },
    });

    expect(handleChange).toHaveBeenCalledWith('12345');
  });

  it('replaces the current code when a shorter code is pasted', () => {
    const handleChange = vi.fn();
    render(<CodeInput label="Code" length={5} value="00000" onChange={handleChange} />);

    fireEvent.paste(screen.getByRole('textbox', { name: 'Code' }), {
      clipboardData: { getData: () => '12' },
    });

    expect(handleChange).toHaveBeenCalledWith('12');
  });
});
