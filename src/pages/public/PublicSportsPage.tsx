import React, { useEffect, useState } from 'react';
import { sportApi } from '../../services/api';
import { Sport } from '../../types/models';
import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid';
import { useNavigate } from 'react-router-dom';
import CustomToolbar from './CustomToolbar';

export default function SportsPage() {
  const [sports, setSports] = useState<Sport[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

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
    navigate(`/public_events?sportTitle=${encodeURIComponent(row.title)}`);
  };

  return (
    <div className="p-4">
<h1 className="text-2xl font-bold mb-4">
        <div className="flex flex-wrap gap-4 items-center justify-center">
          <a href="/public_sports" className="hover:underline text-blue-600">
            Sports
          </a>
          <a href="/public_events" className="hover:underline text-blue-600">
            Events
          </a>
          <a href="/public_scores" className="hover:underline text-blue-600">
            Scores
          </a>
          <a href="/register" className="hover:underline text-blue-600">
            Register to be safe
          </a>
        </div>
      </h1>
      <div
        style={{
          height: 600,
          width: '100%',
          overflowX: 'auto',
        }}
      >
        <DataGrid
          rows={sports || []}
          columns={visibleColumns}
          loading={loading}
          getRowId={(row) => row.key}
          onRowClick={(params) => handleRowClick(params.row)} // Handle row clicks
          components={{ Toolbar: GridToolbar }}
          slots={{
            toolbar: CustomToolbar,
          }}
          slotProps={{
            toolbar: { isAuthenticated },
          }}
          initialState={{
            pagination: {
              paginationModel: { pageSize: 10 },
            },
          }}
          pageSizeOptions={[5, 10, 25]}
          sx={{
            '& .MuiDataGrid-virtualScroller': {
              overflowX: 'auto',
            },
            '& .MuiDataGrid-columnHeaders': {
              minWidth: 'fit-content',
            },
          }}
        />
      </div>
          {/* Footer with Privacy Policy Link */}
          <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 py-4 mt-6">
          <div className="text-center space-x-4">
          <button
              onClick={() => navigate('/public_privacy')}
              className="text-sm text-gray-600 hover:text-indigo-600"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => navigate('/public_terms')}
              className="text-sm text-gray-600 hover:text-indigo-600"
            >
              Terms of Service
            </button>
            <button
              onClick={() => navigate('/public_events')}
              className="text-sm text-gray-600 hover:text-indigo-600"
            >
              Demo Free here
            </button>
          </div>
        </div>
    </div>
  );
}
