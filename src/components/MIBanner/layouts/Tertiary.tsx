'use client';

import { Box, Stack } from '@mui/material';
import type { BannerTitleComponent } from '../model';
import { BannerCTAWithId, BannerModel, ViewState } from '../model';
import { CloseButton, Cta, Message, Title } from '../shared';

export function Tertiary({
  model,
  view,
  title,
  titleComponent,
  message,
  cta,
  onClose,
  closeAriaLabel,
  titleId,
}: Readonly<{
  model: BannerModel;
  view: ViewState;
  title: string;
  titleComponent?: BannerTitleComponent;
  message?: string;
  cta?: BannerCTAWithId;
  onClose?: () => void;
  closeAriaLabel: string;
  titleId: string;
}>) {
  const showCta = !!cta;
  const isHorizontal = view.isHorizontal;

  return (
    <Stack
      direction="row"
      sx={{
        justifyContent: 'space-between',
        width: '100%',
        gap: 2,
        alignItems: 'flex-start',
      }}
    >
      <Stack
        direction={isHorizontal ? 'row' : 'column'}
        sx={{
          flex: 1,
          alignItems: isHorizontal ? 'flex-start' : 'center',
          gap: `${view.contentGapPx}px`,
          minWidth: 0,
        }}
      >
        {model.topIcon && (
          <Box sx={{ color: (theme) => theme.colors.blue[200], mt: isHorizontal ? 0.25 : 0 }}>
            {model.topIcon}
          </Box>
        )}

        <Stack
          direction="column"
          sx={{
            flex: 1,
            gap: 1,
            alignItems: isHorizontal ? 'flex-start' : 'center',
          }}
        >
          <Title
            id={titleId}
            text={title}
            titleComponent={titleComponent}
            textAlign={model.textAlign}
            variant={view.variant}
          />
          {message && <Message text={message} textAlign={model.textAlign} variant={view.variant} />}

          {showCta && (
            <Cta
              id={cta.id}
              kind={model.ctaKind}
              cta={cta}
              ariaLabelledBy={`${titleId} ${cta.id}`}
              alignSelf={isHorizontal ? 'flex-start' : 'center'}
              variant={view.variant}
              sx={{ mt: 0.5 }}
            />
          )}
        </Stack>
      </Stack>

      {onClose && <CloseButton onClose={onClose} ariaLabel={closeAriaLabel} />}
    </Stack>
  );
}
