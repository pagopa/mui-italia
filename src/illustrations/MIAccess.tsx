'use client';

import { Illustration } from '@components/Illustration';
import { MIIllustrationProps, useIllustrationColors } from '../utils/useIllustrations';

export const IllusMIAccess = ({ title = 'MIAccess', mode, ...rest }: MIIllustrationProps) => {
  const { colorPrimary, colorSecondary } = useIllustrationColors(mode);
  return (
    <Illustration name={title} {...rest}>
      <path
        d="M50 90H35V105H15V85L46.3 53.7C45.4314 50.8819 44.9931 47.9489 45 45C45 39.0666 46.7595 33.2664 50.0559 28.3329C53.3524 23.3994 58.0377 19.5543 63.5195 17.2836C69.0013 15.013 75.0333 14.4189 80.8527 15.5765C86.6721 16.734 92.0176 19.5912 96.2132 23.7868C100.409 27.9824 103.266 33.3279 104.424 39.1473C105.581 44.9667 104.987 50.9987 102.716 56.4805C100.446 61.9623 96.6006 66.6477 91.6671 69.9441C86.7336 73.2405 80.9334 75 75 75C72.0511 75.0069 69.1181 74.5686 66.3 73.7L50 90Z"
        fill={colorSecondary}
      />
      <path
        d="M80.1 46.25C78.4424 46.2566 76.8501 45.6045 75.6733 44.4371C74.4965 43.2697 73.8316 41.6826 73.825 40.025C73.8184 38.3674 74.4705 36.7751 75.6379 35.5983C76.8053 34.4215 78.3924 33.7566 80.05 33.75H80.1C81.7576 33.75 83.3473 34.4085 84.5194 35.5806C85.6915 36.7527 86.35 38.3424 86.35 40C86.35 41.6576 85.6915 43.2473 84.5194 44.4194C83.3473 45.5915 81.7576 46.25 80.1 46.25Z"
        fill={colorPrimary}
      />
    </Illustration>
  );
};
