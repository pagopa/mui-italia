'use client';

import { styled } from '@mui/material';
import TextField from '@mui/material/TextField';

type StyledTextFieldProps = {
  successState?: boolean;
};

export const StyledTextField = styled(TextField, {
  shouldForwardProp: (prop) => prop !== 'successState',
})<StyledTextFieldProps>(({ theme }) => ({
  '& .MuiInputLabel-root': {
    fontSize: theme.typography.fontSize,
  },
  '& .MuiInputLabel-outlined': {
    transform: 'translate(0.8rem, 0.8rem) scale(1)',
    '&.MuiInputLabel-shrink': {
      transform: 'translate(0.875rem, -0.663rem) scale(0.75)',
    },
  },
  '& .MuiInputLabel-root.Mui-focused': {
    color: theme.colors.blue[500],
  },
  '& .MuiInputLabel-root.Mui-focused.Mui-error': {
    color: theme.colors.error[600],
  },
  '& .MuiInputLabel-root.Mui-error': {
    color: theme.colors.error[600],
  },
  '& .MuiFormLabel-asterisk, & .MuiFormLabel-asterisk.Mui-focused': {
    color: theme.colors.error[600],
  },
  '& .MuiFormHelperText-root': {
    fontWeight: theme.typography.fontWeightRegular,
    fontSize: '14px',
  },
  '& .MuiFormHelperText-root.Mui-error': {
    color: theme.colors.error[600],
  },
  '& .MuiOutlinedInput-root': {
    minHeight: theme.spacing(6),
    borderRadius: theme.shape.radius[8],
    padding: '0.60rem',
    '&.MuiInputBase-adornedEnd': {
      paddingRight: theme.spacing(0),
    },
    // MUI 9 removed height: 0.01em: without it adornments add to the field height
    '& .MuiInputAdornment-root': {
      height: '0.01em',
      maxHeight: '2em',
    },
    '& .MuiInputAdornment-positionStart': {
      color: theme.palette.decorativeIcon,
      '& .MuiSvgIcon-root': {
        padding: `${theme.spacing(0.5)} ${theme.spacing(0.25)}`,
      },
    },
    '& .MuiInputAdornment-positionEnd': {
      marginRight: 0,
      '& .MuiSvgIcon-root': {
        height: '24px',
        width: '24px',
      },
      '& .MuiSvgIcon-colorError': {
        color: theme.colors.error[600],
      },
      '& .MuiSvgIcon-colorSuccess': {
        color: theme.colors.success[700],
      },
    },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: theme.colors.blue[500],
    },
    '&.Mui-error .MuiOutlinedInput-notchedOutline': {
      borderColor: theme.colors.error[600],
    },
    '&.Mui-error.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: theme.colors.error[600],
    },
  },
  '& .MuiOutlinedInput-input': {
    padding: theme.spacing(0),
  },
  '& .MuiInputBase-multiline': {
    alignItems: 'flex-start',
    '& .MuiInputAdornment-positionEnd': {
      alignSelf: 'flex-start',
      marginTop: theme.spacing(1.5),
      marginRight: theme.spacing(0.5),
    },
  },
}));
