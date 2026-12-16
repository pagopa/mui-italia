'use client';

import { Illustration } from '@components/Illustration';
import { MIIllustrationProps, useIllustrationColors } from '../utils/useIllustrations';

export const IllusMIFirma = ({ title = 'MIFirma', mode, ...rest }: MIIllustrationProps) => {
  const { colorPrimary, colorSecondary } = useIllustrationColors(mode);
  return (
    <Illustration name={title} {...rest}>
      <path d="M15 79.9998V105H40L88.935 56.2898L63.71 31.0698L15 79.9998Z" fill={colorSecondary} />
      <path
        d="M102.07 29.0701L90.93 17.9301C90.0011 16.9988 88.8975 16.2599 87.6826 15.7558C86.4677 15.2517 85.1653 14.9922 83.85 14.9922C82.5346 14.9922 81.2322 15.2517 80.0173 15.7558C78.8024 16.2599 77.6989 16.9988 76.77 17.9301L63.71 31.0701L88.935 56.2901L102.055 43.2251C102.986 42.2972 103.726 41.1948 104.231 39.9809C104.736 38.767 104.996 37.4654 104.998 36.1507C104.999 34.8359 104.741 33.5338 104.239 32.3188C103.737 31.1039 102.999 29.9999 102.07 29.0701Z"
        fill={colorPrimary}
      />
      <path
        d="M105 108.75H70C69.0054 108.75 68.0516 108.355 67.3484 107.652C66.6451 106.948 66.25 105.995 66.25 105C66.25 104.005 66.6451 103.052 67.3484 102.348C68.0516 101.645 69.0054 101.25 70 101.25H105C105.995 101.25 106.948 101.645 107.652 102.348C108.355 103.052 108.75 104.005 108.75 105C108.75 105.995 108.355 106.948 107.652 107.652C106.948 108.355 105.995 108.75 105 108.75Z"
        fill={colorPrimary}
      />
    </Illustration>
  );
};
