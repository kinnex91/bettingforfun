import React, { useEffect, useState } from 'react';
import { sportApi } from '../../services/api';
import { Sport } from '../../types/models';
import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid';

export default function SportsPage() {
  const [sports, setSports] = useState<Sport[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchSports = async () => {
      try {
        const data = await sportApi.getAll();
        setSports(data);
      } catch (error) {
        console.error('Failed to fetch sports:', error);
        setSports([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSports();
  }, []);

  // Define columns
  const allColumns: GridColDef[] = [
    { field: 'key', headerName: 'Key', width: 200 }, // This column will be filtered out
    { field: 'title', headerName: 'Title', flex: 1, minWidth: 120 }, // Ensure title column remains visible
    { field: 'group', headerName: 'Group', flex: 1, minWidth: 120 }, // Set minWidth for better display on smaller screens
    { field: 'description', headerName: 'Description', flex: 2, minWidth: 200 },
    {
      field: 'active',
      headerName: 'Active',
      width: 120,
      renderCell: (params) =>
        params.value ? (
          <span className="text-green-600">Yes</span>
        ) : (
          <span className="text-red-600">No</span>
        ),
    },
    {
      field: 'hasOutrights',
      headerName: 'Outrights',
      width: 120,
      renderCell: (params) =>
        params.value ? (
          <span className="text-green-600">Yes</span>
        ) : (
          <span className="text-red-600">No</span>
        ),
    },
  ];

  // Filter out the 'key' column
  const visibleColumns = allColumns.filter((column) => column.field !== 'key');

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Sports</h1>
      <div
        style={{
          height: 600,
          width: '100%',
          overflowX: 'auto', // Enable horizontal scrolling
        }}
      >
        <DataGrid
          rows={sports || []}
          columns={visibleColumns} // Pass only visible columns
          loading={loading}
          getRowId={(row) => row.key}
          components={{ Toolbar: GridToolbar }}
          initialState={{
            pagination: {
              paginationModel: { pageSize: 10 },
            },
          }}
          pageSizeOptions={[5, 10, 25]}
          sx={{
            '& .MuiDataGrid-virtualScroller': {
              overflowX: 'auto', // Ensure horizontal scroll within the grid body
            },
            '& .MuiDataGrid-columnHeaders': {
              minWidth: 'fit-content', // Ensure header columns adapt to content
            },
          }}
        />
      </div>
    </div>
  );
}
