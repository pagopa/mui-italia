import { ThemeProvider, createTheme } from '@mui/material/styles';
import { linearProgressClasses } from '@mui/material/LinearProgress';
import { vi } from 'vitest';
import { act, fireEvent, render, screen } from '../../../test-utils';
import { theme } from '../../../theme';
import { MIProgressKpiCard } from '../index';

const customTheme = createTheme(theme, {
  colors: {
    neutral: { grey: { 100: '#112233', 700: '#445566' } },
    blue: { 500: '#778899' },
    success: { 700: '#226644' },
  },
});

// jsdom resolves computed styles by rule order, ignoring selector specificity, so MUI's
// later-inserted bar color would win. Read the fill color from the card's root-scoped rule instead.
const getBarFillColor = (bar: Element) =>
  Array.from(document.styleSheets)
    .flatMap((sheet) => Array.from(sheet.cssRules))
    .filter(
      (rule): rule is CSSStyleRule =>
        'selectorText' in rule &&
        typeof rule.selectorText === 'string' &&
        rule.selectorText.endsWith(` .${linearProgressClasses.bar}`) &&
        bar.matches(rule.selectorText)
    )
    .slice(-1)[0]
    ?.style.getPropertyValue('background-color');

describe('MIProgressKpiCard theme customization', () => {
  it('uses the active theme and exposes a focusable tooltip button', async () => {
    render(
      <ThemeProvider theme={customTheme}>
        <MIProgressKpiCard
          localeFormat="it-IT"
          title="Customized KPI"
          tooltipText="More information"
          denominator={10}
          bars={[{ numerator: 5, label: 'Processed items' }]}
        />
      </ThemeProvider>
    );

    expect(screen.getByText('Customized KPI')).toHaveStyle({ color: '#445566' });
    expect(screen.getByText('Processed items')).toHaveStyle({ color: '#445566' });
    expect(screen.getByTestId('InfoOutlinedIcon')).toHaveStyle({ color: '#778899' });
    const tooltipButton = screen.getByRole('button', { name: 'More information' });
    expect(tooltipButton).toHaveAttribute('type', 'button');
    expect(tooltipButton).toHaveAttribute('tabindex', '0');
    // MUI Tooltip opens on focus only when focus is visible (keyboard modality)
    fireEvent.keyDown(document.body, { key: 'Tab' });
    act(() => tooltipButton.focus());
    expect(await screen.findByRole('tooltip')).toHaveTextContent('More information');
  });

  it.each([
    { numerator: 5, fillColor: '#778899', completed: false },
    { numerator: 10, fillColor: '#226644', completed: true },
  ])('uses the active theme for progress $numerator/10', ({ numerator, fillColor, completed }) => {
    render(
      <ThemeProvider theme={customTheme}>
        <MIProgressKpiCard localeFormat="it-IT" title="Customized KPI" denominator={10} bars={[{ numerator }]} />
      </ThemeProvider>
    );

    const progress = screen.getByRole('progressbar');
    expect(progress).toHaveStyle({ backgroundColor: '#112233' });
    expect(getBarFillColor(progress.querySelector(`.${linearProgressClasses.bar}`)!)).toBe(fillColor);
    if (completed) {
      expect(screen.getByTestId('CheckCircleIcon')).toHaveStyle({ color: '#226644' });
    } else {
      expect(screen.queryByTestId('CheckCircleIcon')).not.toBeInTheDocument();
    }
  });
});

describe('MIProgressKpiCard', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders the title, the icon and the tooltip button', () => {
    render(
      <MIProgressKpiCard
        localeFormat="it-IT"
        title="Pratiche"
        icon={<span data-testid="kpi-icon" />}
        tooltipText="Maggiori informazioni"
        denominator={10}
        bars={[{ numerator: 5 }]}
      />
    );

    expect(screen.getByText('Pratiche')).toBeInTheDocument();
    expect(screen.getByTestId('kpi-icon')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Maggiori informazioni' })).toBeInTheDocument();
  });

  it('renders the sum of all bar numerators as the total percentage', () => {
    render(
      <MIProgressKpiCard
        localeFormat="it-IT"
        title="Pratiche"
        denominator={10}
        bars={[
          { numerator: 2, label: 'Approvate' },
          { numerator: 3, label: 'In attesa' },
        ]}
      />
    );

    expect(screen.getByText('50%')).toBeInTheDocument();
    expect(screen.getByText('Approvate')).toBeInTheDocument();
    expect(screen.getByText('In attesa')).toBeInTheDocument();
  });

  it('renders the bars with the shared denominator', () => {
    render(<MIProgressKpiCard localeFormat="it-IT" title="Pratiche" denominator={10} bars={[{ numerator: 5 }]} />);

    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '50');
  });

  it.each([
    { localeFormat: 'it-IT', numerator: '1.234', denominator: '5.000', percentage: '24,7%' },
    { localeFormat: 'en-US', numerator: '1,234', denominator: '5,000', percentage: '24.7%' },
  ])('passes $localeFormat to the bars and total percentage', ({ localeFormat, numerator, denominator, percentage }) => {
    render(
      <MIProgressKpiCard
        localeFormat={localeFormat}
        title="Processed items"
        denominator={5000}
        bars={[{ numerator: 1234 }]}
      />
    );

    expect(screen.getByText(numerator)).toBeInTheDocument();
    expect(screen.getByText(denominator)).toBeInTheDocument();
    expect(screen.getByText(percentage)).toBeInTheDocument();
  });

  it('uses it-IT formatting when localeFormat is omitted', () => {
    render(<MIProgressKpiCard title="Processed items" denominator={5000} bars={[{ numerator: 1234 }]} />);

    expect(screen.getByText('1.234')).toBeInTheDocument();
    expect(screen.getByText('5.000')).toBeInTheDocument();
    expect(screen.getByText('24,7%')).toBeInTheDocument();
  });

  it.each([true, false])('keeps accessible names unique across cards with bar labels: %s', (hasLabels) => {
    render(
      <>
        <MIProgressKpiCard
          localeFormat="en-US"
          title="Applications"
          denominator={10}
          bars={[{ numerator: 3, label: hasLabels ? 'Approved applications' : undefined }]}
        />
        <MIProgressKpiCard
          localeFormat="en-US"
          title="Payments"
          denominator={20}
          bars={[{ numerator: 8, label: hasLabels ? 'Completed payments' : undefined }]}
        />
      </>
    );

    const applicationName = hasLabels ? 'Approved applications' : 'Applications';
    const paymentName = hasLabels ? 'Completed payments' : 'Payments';
    const applicationLabel = screen.getByText(applicationName);
    const paymentLabel = screen.getByText(paymentName);
    expect(applicationLabel.id).not.toBe('');
    expect(paymentLabel.id).not.toBe('');
    expect(applicationLabel.id).not.toBe(paymentLabel.id);
    expect(screen.getByRole('progressbar', { name: applicationName })).toHaveAttribute(
      'aria-labelledby', applicationLabel.id
    );
    expect(screen.getByRole('progressbar', { name: paymentName })).toHaveAttribute(
      'aria-labelledby', paymentLabel.id
    );
  });

  it.each([0, -5])('renders 0%% and no bar progress when denominator is %s', (denominator) => {
    render(<MIProgressKpiCard localeFormat="it-IT" title="Pratiche" denominator={denominator} bars={[{ numerator: 5 }]} />);

    expect(screen.getByText('0%')).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');
  });

  it('logs an error when the total numerator exceeds the denominator', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <MIProgressKpiCard
        localeFormat="it-IT"
        title="Pratiche"
        denominator={10}
        bars={[{ numerator: 8 }, { numerator: 7 }]}
      />
    );

    expect(screen.getByText('150%')).toBeInTheDocument();
    expect(consoleError).toHaveBeenCalledWith('Total numerator exceeds the denominator');
  });

  it('does not log an error when the total numerator equals the denominator', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <MIProgressKpiCard localeFormat="it-IT" title="Pratiche" denominator={10} bars={[{ numerator: 4 }, { numerator: 6 }]} />
    );

    expect(screen.getByText('100%')).toBeInTheDocument();
    expect(consoleError).not.toHaveBeenCalled();
  });

  it('forwards sx styles to the root card and lets them override defaults', () => {
    render(
      <MIProgressKpiCard
        localeFormat="it-IT"
        title="Pratiche"
        denominator={10}
        bars={[{ numerator: 5 }]}
        sx={{ width: '100%', backgroundColor: 'red' }}
      />
    );

    const card = screen.getByText('Pratiche').closest('.MuiPaper-root')!;
    const cardStyles = window.getComputedStyle(card);
    expect(cardStyles.width).toBe('100%');
    expect(cardStyles.boxSizing).toBe('border-box');
    expect(cardStyles.backgroundColor).toBe('rgb(255, 0, 0)');
  });

  it('supports an array sx prop', () => {
    render(
      <MIProgressKpiCard
        localeFormat="it-IT"
        title="Pratiche"
        denominator={10}
        bars={[{ numerator: 5 }]}
        sx={[{ width: '100%' }, { boxSizing: 'content-box' }]}
      />
    );

    const card = screen.getByText('Pratiche').closest('.MuiPaper-root');
    expect(card).toHaveStyle({ width: '100%', boxSizing: 'content-box' });
  });

  it('does not log an error when the denominator is zero', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(<MIProgressKpiCard localeFormat="it-IT" title="Pratiche" denominator={0} bars={[{ numerator: 5 }]} />);

    expect(consoleError).not.toHaveBeenCalled();
  });
});