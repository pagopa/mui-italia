import { MIButton } from '@components/MIButton';
import { MIChip } from '@components/MIChip';
import { MIIconButton } from '@components/MIIconButton';
import { Close as CloseIcon } from '@mui/icons-material';
import { Box, BoxProps, styled, Typography } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';
import type {
  BannerColorStyle,
  BannerCTA,
  BannerTitleComponent,
  BannerVariant,
  CtaKind,
  ThemeColor,
} from './model';

const resolveColor = (theme: Theme, value: ThemeColor) =>
  typeof value === 'function' ? value(theme) : value;

type RootProps = BoxProps & {
  colorStyle: BannerColorStyle;
};

export const Root = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'colorStyle',
})<RootProps>(({ theme, colorStyle }) => ({
  backgroundColor: resolveColor(theme, colorStyle.background),
  border: `1px solid ${resolveColor(theme, colorStyle.border)}`,
  borderRadius: theme.spacing(1),
}));

export const Inner = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
}));

export const BlueBar = styled(Box)(({ theme }) => ({
  width: 4,
  borderRadius: theme.spacing(0.5),
  backgroundColor: theme.colors.blue[500],
  marginRight: theme.spacing(2),
  alignSelf: 'stretch',
}));

export function CloseButton({
  onClose,
  ariaLabel,
}: Readonly<{ onClose: () => void; ariaLabel: string }>) {
  return (
    <MIIconButton
      onClick={onClose}
      sx={{ color: (theme) => theme.colors.neutral.black }}
      aria-label={ariaLabel}
    >
      <CloseIcon fontSize="small" />
    </MIIconButton>
  );
}

export function BadgeChip({ text }: Readonly<{ text: string }>) {
  return (
    <MIChip
      color="highlight"
      label={text}
      wrapLabel
      sx={{
        alignSelf: 'flex-start',
      }}
    />
  );
}

export function Cta({
  kind,
  cta,
  alignSelf,
  variant,
  id,
  ariaLabelledBy,
  sx,
}: Readonly<{
  kind: CtaKind;
  cta: BannerCTA;
  alignSelf?: 'flex-start' | 'center' | 'flex-end';
  variant: BannerVariant;
  id?: string;
  ariaLabelledBy?: string;
  sx?: SxProps<Theme>;
}>) {
  const isLink = cta.href !== undefined;
  const linkProps = isLink
    ? {
        href: cta.href,
        target: cta.target ?? '_self',
        rel: cta.target === '_blank' ? (cta.rel ?? 'noopener noreferrer') : cta.rel,
      }
    : { onClick: cta.onClick };
  const isContained = kind === 'contained';

  return (
    <MIButton
      id={id}
      aria-labelledby={ariaLabelledBy}
      variant={isContained ? 'contained' : 'text'}
      {...linkProps}
      sx={{
        ...(!isContained && { fontSize: variant === 'tertiary' ? '16px' : '14px' }),
        alignSelf,
        ...sx,
      }}
    >
      {cta.label}
    </MIButton>
  );
}

export function Title({
  text,
  textAlign,
  variant,
  fontSizeOverride,
  id,
  titleComponent = 'p',
}: Readonly<{
  text: string;
  textAlign: 'left' | 'center';
  variant: BannerVariant;
  fontSizeOverride?: string;
  id?: string;
  titleComponent?: BannerTitleComponent;
}>) {
  const defaultFontSize = variant === 'tertiary' ? '16px' : '24px';
  const fontSize = fontSizeOverride ?? defaultFontSize;

  return (
    <Typography
      id={id}
      component={titleComponent}
      color={(theme) => theme.colors.neutral.black}
      sx={{
        fontWeight: 700,
        fontSize,
        lineHeight: 1.2,
        textAlign,
        color: (theme) => theme.colors.neutral.black,
        // prevents long unbroken strings from overflowing the banner.
        overflowWrap: 'anywhere',
        wordBreak: 'break-word',
      }}
    >
      {text}
    </Typography>
  );
}

export function Message({
  text,
  textAlign,
  variant,
}: Readonly<{
  text: string;
  textAlign: 'left' | 'center';
  variant: BannerVariant;
}>) {
  return (
    <Typography
      variant="body2"
      sx={{
        color: (theme) => theme.colors.neutral.grey[700],
        textAlign,
        fontSize: variant === 'tertiary' ? '14px' : undefined,
        overflowWrap: 'anywhere',
        wordBreak: 'break-word',
      }}
    >
      {text}
    </Typography>
  );
}
