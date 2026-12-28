import { MenuList } from '@mui/material';
import { ReactNode } from 'react';
import { fireEvent, render, screen } from '../../../../test-utils';
import MIMenuItem from '../MIMenuItem';

const renderMenuItem = (ui: ReactNode) => render(<MenuList>{ui}</MenuList>);

describe('MIMenuItem', () => {
  it('renders the label', () => {
    renderMenuItem(<MIMenuItem id="test" label="Profile" onClick={vi.fn()} />);

    expect(screen.getByRole('menuitem', { name: 'Profile' })).toBeInTheDocument();
  });

  it('renders the icon when startIcon is provided', () => {
    renderMenuItem(
      <MIMenuItem
        id="test"
        label="Profile"
        startIcon={<span data-testid="profile-icon" />}
        onClick={vi.fn()}
      />
    );

    expect(screen.getByTestId('profile-icon')).toBeInTheDocument();
  });

  it('does not render an icon when startIcon is omitted', () => {
    renderMenuItem(<MIMenuItem id="test" label="Logout" onClick={vi.fn()} />);

    expect(document.querySelector('.MuiListItemIcon-root')).not.toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const handleClick = vi.fn();
    renderMenuItem(<MIMenuItem id="test" label="Settings" onClick={handleClick} />);

    fireEvent.click(screen.getByRole('menuitem', { name: 'Settings' }));

    expect(handleClick).toHaveBeenCalledOnce();
  });

  it('forwards standard MenuItem props', () => {
    renderMenuItem(<MIMenuItem id="test" label="Disabled item" onClick={vi.fn()} disabled />);

    expect(screen.getByRole('menuitem', { name: 'Disabled item' })).toHaveAttribute(
      'aria-disabled',
      'true'
    );
  });
});
