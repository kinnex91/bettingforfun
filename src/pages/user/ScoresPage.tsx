import React, { useEffect, useState } from 'react';
import { eventApi } from '../../services/api';
import { Event } from '../../types/models';
import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid';

export default function ScoresPage() {
  const [scores, setScores] = useState<Event[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchScores = async () => {
      try {
        const data = await eventApi.getAllWithScores();
        setScores(data);
      } catch (error) {
        console.error('Failed to fetch scores:', error);
        setScores([]);
      } finally {
        setLoading(false);
      }
    };

    fetchScores();
  }, []);

  const columns: GridColDef[] = [
    {
      field: 'lastUpdate',
      headerName: 'Last Updated',
      flex: 1,
      minWidth: 200,
      valueFormatter: (params) =>
        params.value ? new Date(params.value).toLocaleString() : 'N/A',
    },
    {
      field: 'scores',
      headerName: 'Scores',
      flex: 1,
      minWidth: 200,
      renderCell: (params) => {
        const scores = params.value;
        if (!scores || scores.length === 0) {
          return <span>No scores</span>;
        }
        return (
          <div>
            {scores.map((score: { name: string; score: string }, index: number) => (
              <div key={index}>
                {score.name}: {score.score}
              </div>
            ))}
          </div>
        );
      },
    },
    { field: 'sportTitle', headerName: 'Sport', flex: 1, minWidth: 150 },
    { field: 'homeTeam', headerName: 'Home Team', flex: 1, minWidth: 150 },
    { field: 'awayTeam', headerName: 'Away Team', flex: 1, minWidth: 150 },
   
    {
      field: 'commenceTime',
      headerName: 'Match Date',
      flex: 1,
      minWidth: 200,
      valueFormatter: (params) => new Date(params.value).toLocaleString(),
    },
   
  ];

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Scores</h1>
      <div
        style={{
          height: 600,
          width: '100%',
          overflowX: 'auto', // Enable horizontal scrolling
        }}
      >
        <DataGrid
          rows={scores || []}
          columns={columns}
          loading={loading}
          getRowId={(row) => row.id}
          components={{ Toolbar: GridToolbar }}
          initialState={{
            sorting: {
              sortModel: [{ field: 'lastUpdate', sort: 'desc' }], // Default sorting
            },
            pagination: {
              paginationModel: { pageSize: 10 },
            },
          }}
          pageSizeOptions={[5, 10, 25]}
          sx={{
            '& .MuiDataGrid-virtualScroller': {
              overflowX: 'auto', // Ensure grid content scrolls horizontally
            },
            '& .MuiDataGrid-columnHeaders': {
              minWidth: 'fit-content', // Prevent column headers from shrinking
            },
          }}
        />
      </div>
    </div>
  );
}
