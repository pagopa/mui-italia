'use client';

import { Illustration } from '@components/Illustration';
import { MIIllustrationProps, useIllustrationColors } from '../utils/useIllustrations';

export const IllusMIFlag = ({ title = 'MIFlag', mode, ...rest }: MIIllustrationProps) => {
  const { colorPrimary, colorSecondary } = useIllustrationColors(mode);
  return (
    <Illustration name={title} {...rest}>
      <path
        d="M102.5 47.5C102.518 49.0389 102.056 50.5452 101.178 51.8089C100.3 53.0727 99.0488 54.0309 97.6 54.55L35.85 77.35C35.5785 77.4524 35.2902 77.5033 35 77.5V17.5C35.2894 17.5054 35.5762 17.556 35.85 17.65L97.6 40.45C99.0488 40.9691 100.3 41.9273 101.178 43.1911C102.056 44.4548 102.518 45.9611 102.5 47.5Z"
        fill={colorSecondary}
      />
      <path
        d="M45 101.25H38.75V15C38.75 14.0054 38.3549 13.0516 37.6517 12.3483C36.9484 11.6451 35.9946 11.25 35 11.25C34.0054 11.25 33.0516 11.6451 32.3483 12.3483C31.6451 13.0516 31.25 14.0054 31.25 15V101.25H25C24.0054 101.25 23.0516 101.645 22.3483 102.348C21.6451 103.052 21.25 104.005 21.25 105C21.25 105.995 21.6451 106.948 22.3483 107.652C23.0516 108.355 24.0054 108.75 25 108.75H45C45.9946 108.75 46.9484 108.355 47.6516 107.652C48.3549 106.948 48.75 105.995 48.75 105C48.75 104.005 48.3549 103.052 47.6516 102.348C46.9484 101.645 45.9946 101.25 45 101.25Z"
        fill={colorPrimary}
      />
    </Illustration>
  );
};
