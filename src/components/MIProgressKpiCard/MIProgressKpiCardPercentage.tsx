'use client';

import { Typography } from '@mui/material';
import { FC } from 'react';
import { pxToRem } from '../../theme';
import { percentageFormatter } from './utils';

const MIProgressKpiCardPercentage: FC<{ percentage: number; localeFormat: string }> = ({
  percentage,
  localeFormat,
}) => (
  <Typography sx={{ fontSize: pxToRem(32), fontWeight: 600, mb: 1, mt: 1 }}>
    {percentageFormatter(localeFormat).format(percentage)}%
  </Typography>
);

export default MIProgressKpiCardPercentage;
