import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { eventApi } from '../../services/api';
import { Event } from '../../types/models';
import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid';
import { CheckCircle, XCircle } from 'lucide-react';

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await eventApi.getAll();
        setEvents(data);
      } catch (error) {
        console.error('Failed to fetch events:', error);
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const handleRowClick = (params: { row: Event }) => {
    const { sportTitle, commenceTime, scores } = params.row;
    if (scores && scores.length > 0) {
      navigate(
        `/dashboard/scores?sportTitle=${encodeURIComponent(
          sportTitle
        )}&commenceTime=${encodeURIComponent(commenceTime)}`
      );
    }
  };

  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 100 },
    { field: 'sportTitle', headerName: 'Sport', flex: 1, sortable: true },
    { field: 'homeTeam', headerName: 'Home Team', flex: 1 },
    { field: 'awayTeam', headerName: 'Away Team', flex: 1 },
    {
      field: 'commenceTime',
      headerName: 'Start Time',
      flex: 1,
      sortable: true,
      valueFormatter: (params) => new Date(params.value).toLocaleString(),
    },
    {
      field: 'hasScore',
      headerName: 'Score',
      width: 100,
      sortable: true, // Enable sorting
      sortComparator: (v1, v2) => {
        // Sort based on whether a score is available
        const score1 = v1 ? 1 : 0;
        const score2 = v2 ? 1 : 0;
        return score1 - score2;
      },
      valueGetter: (params) => !!(params.row.scores && params.row.scores.length > 0),
      renderCell: (params) => {
        const hasScore = params.row.scores && params.row.scores.length > 0;
        return hasScore ? (
          <CheckCircle className="text-green-500" size={20} />
        ) : (
          <XCircle className="text-red-500" size={20} />
        );
      },
    },
  ];

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Events</h1>
      <div style={{ height: 600, width: '100%' }}>
        <DataGrid
          rows={events || []}
          columns={columns}
          loading={loading}
          getRowId={(row) => row.id}
          components={{ Toolbar: GridToolbar }}
          onRowClick={(params) => handleRowClick(params)}
          initialState={{
            sorting: {
              sortModel: [{ field: 'sportTitle', sort: 'asc' }], // Default sorting
            },
            pagination: {
              paginationModel: { pageSize: 10 },
            },
          }}
          pageSizeOptions={[5, 10, 25]}
          disableRowSelectionOnClick
          sx={{
            '& .MuiDataGrid-row:hover': {
              cursor: 'pointer',
              backgroundColor: '#f5f5f5',
            },
            '& .MuiDataGrid-row[data-has-score="false"]': {
              cursor: 'not-allowed',
              opacity: 0.6,
            },
          }}
          getRowClassName={(params) =>
            params.row.scores && params.row.scores.length > 0
              ? 'data-has-score-true'
              : 'data-has-score-false'
          }
        />
      </div>
    </div>
  );
}
