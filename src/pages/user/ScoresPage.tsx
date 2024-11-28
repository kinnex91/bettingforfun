import React, { useEffect, useState } from 'react';
import { eventApi } from '../../services/api';
import { Event } from '../../types/models';
import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid';

export default function ScoresPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchScores = async () => {
      try {
        const data = await eventApi.getAllWithScores();
        setEvents(data);
      } catch (error) {
        console.error('Failed to fetch scores:', error);
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchScores();
  }, []);

  const columns: GridColDef[] = [
    { field: 'sportTitle', headerName: 'Sport', flex: 1 },
    { field: 'homeTeam', headerName: 'Home Team', flex: 1 },
    { field: 'awayTeam', headerName: 'Away Team', flex: 1 },
    {
      field: 'scores',
      headerName: 'Scores',
      flex: 1,
      renderCell: (params) => {
        const scores = params.value;
        if (!scores || scores.length === 0) {
          return <span>No scores</span>;
        }
        return (
          <div>
            {scores.map((score: { name: string | number | boolean | React.ReactElement<any, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Iterable<React.ReactNode> | null | undefined; score: string | number | boolean | React.ReactElement<any, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Iterable<React.ReactNode> | null | undefined; }, index: React.Key | null | undefined) => (
              <div key={index}>
                {score.name}: {score.score}
              </div>
            ))}
          </div>
        );
      },
    },
    {
      field: 'commenceTime',
      headerName: 'Match Date',
      flex: 1,
      valueFormatter: (params) => new Date(params.value).toLocaleString(),
    },
    {
      field: 'lastUpdate',
      headerName: 'Last Updated',
      flex: 1,
      valueFormatter: (params) =>
        params.value ? new Date(params.value).toLocaleString() : 'N/A',
    },
  ];

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Scores</h1>
      <div style={{ height: 600, width: '100%' }}>
        <DataGrid
          rows={events}
          columns={columns}
          loading={loading}
          getRowId={(row) => row.id}
          components={{ Toolbar: GridToolbar }}
          initialState={{
            sorting: {
              sortModel: [{ field: 'lastUpdate', sort: 'desc' }],
            },
            pagination: {
              paginationModel: { pageSize: 10 },
            },
          }}
          pageSizeOptions={[5, 10, 25]}
        />
      </div>
    </div>
  );
}
