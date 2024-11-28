import React, { useEffect, useState } from 'react';
import { sportApi } from '../../services/api';
import { Sport } from '../../types/models';
import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid';
import { useNavigate } from 'react-router-dom';

export default function SportsPage() {
  const [sports, setSports] = useState<Sport[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const navigate = useNavigate();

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

  const allColumns: GridColDef[] = [
    { field: 'key', headerName: 'Key', width: 200 },
    { field: 'title', headerName: 'Title', flex: 1, minWidth: 120 },
    { field: 'group', headerName: 'Group', flex: 1, minWidth: 120 },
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

  const visibleColumns = allColumns.filter((column) => column.field !== 'key');

  const handleRowClick = (row: Sport) => {
    navigate(`/dashboard/events?sportTitle=${encodeURIComponent(row.title)}`);
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Sports</h1>
      <div
        style={{
          height: 600,
          width: '100%',
          overflowX: 'auto', // Horizontal scrolling for the grid container
        }}
      >
        <DataGrid
          rows={sports || []}
          columns={visibleColumns}
          loading={loading}
          getRowId={(row) => row.key}
          onRowClick={(params) => handleRowClick(params.row)}
          components={{ Toolbar: GridToolbar }}
          initialState={{
            pagination: {
              paginationModel: { pageSize: 10 },
            },
          }}
          pageSizeOptions={[5, 10, 25]}
          sx={{
            '& .MuiDataGrid-root': {
              overflow: 'auto', // Allow grid to scroll horizontally
            },
            '& .MuiDataGrid-virtualScroller': {
              minWidth: '700px', // Ensure content doesn't shrink too small
            },
            '& .MuiDataGrid-columnHeaders': {
              minWidth: 'fit-content',
            },
            '@media (max-width: 600px)': {
              '& .MuiDataGrid-root': {
                fontSize: '0.8rem', // Adjust font size for smaller screens
              },
              '& .MuiDataGrid-columnHeaders': {
                minWidth: 'fit-content',
              },
            },
          }}
        />
      </div>
    </div>
  );
}
