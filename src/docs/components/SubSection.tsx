import { Box, Typography } from '@mui/material';
import { FC, ReactNode } from 'react';

type Props = {
  title: string;
  description?: string;
  children: ReactNode;
};

const SubSection: FC<Props> = ({ title, description, children }) => (
  <Box sx={{ mt: 2 }}>
    <Typography variant="h3" gutterBottom sx={{ fontSize: 22, fontWeight: 500 }}>
      {title}
    </Typography>
    {description && (
      <Typography variant="body1" sx={{ mb: 2, color: 'text.secondary' }}>
        {description}
      </Typography>
    )}
    {children}
  </Box>
);

export default SubSection;
