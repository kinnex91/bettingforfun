import React from 'react';
import { styled } from '@mui/material/styles';

const StyledGridContainer = styled('div')(({ theme }) => ({
  height: '600px',
  width: '100%',
  backgroundColor: '#fff',
  borderRadius: '0.5rem',
  boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  overflow: 'hidden',
  '& .MuiDataGrid-root': {
    border: 'none',
    '& .MuiDataGrid-cell': {
      borderBottom: '1px solid #f0f0f0',
      padding: '8px',
      '@media (max-width: 640px)': {
        padding: '4px',
        fontSize: '0.875rem',
      },
    },
    '& .MuiDataGrid-columnHeader': {
      backgroundColor: '#fafafa',
      borderBottom: '1px solid #f0f0f0',
      padding: '8px',
      '@media (max-width: 640px)': {
        padding: '4px',
        fontSize: '0.875rem',
      },
    },
    '& .MuiDataGrid-columnHeaders': {
      backgroundColor: '#fafafa',
      borderBottom: '1px solid #f0f0f0',
    },
    '& .MuiDataGrid-footerContainer': {
      borderTop: '1px solid #f0f0f0',
    },
  },
}));

interface Props {
  children: React.ReactNode;
}

export default function DataGridContainer({ children }: Props) {
  return <StyledGridContainer>{children}</StyledGridContainer>;
}