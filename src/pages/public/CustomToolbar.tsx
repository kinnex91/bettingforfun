import React from 'react';
import {
  GridToolbarContainer,
  GridToolbarColumnsButton,
  GridToolbarFilterButton,
  GridToolbarDensitySelector,
  GridToolbarExport,
} from '@mui/x-data-grid';
import { toast } from 'react-toastify';



const CustomToolbar: React.FC<CustomToolbarProps> = ({ isAuthenticated }) => {



  const handleExportClick = () => {
   
      toast.error('You must be registered to use this functionality.');
   
  };

  return (
    <GridToolbarContainer>
      <GridToolbarColumnsButton />
      <GridToolbarFilterButton />
      <GridToolbarDensitySelector />
      {isAuthenticated ? (
        <GridToolbarExport />
      ) : (
        <button onClick={handleExportClick}>
          Export
        </button>
      )}
    </GridToolbarContainer>
  );
};

export default CustomToolbar;
