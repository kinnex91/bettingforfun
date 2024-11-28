import React, { useEffect, useState } from 'react';
import { eventApi } from '../../services/api';
import { Event } from '../../types/models';
import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid';
import { useNavigate, useSearchParams } from 'react-router-dom';

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchParams] = useSearchParams();
  const sportTitleFilter = searchParams.get('sportTitle');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await eventApi.getAll();
        if (sportTitleFilter) {
          setEvents(data.filter((event) => event.sportTitle === sportTitleFilter));
        } else {
          setEvents(data);
        }
      } catch (error) {
        console.error('Failed to fetch events:', error);
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [sportTitleFilter]);

  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID' },
    { field: 'sportTitle', headerName: 'Sport', flex: 1 },
    { field: 'homeTeam', headerName: 'Home Team', flex: 1 },
    { field: 'awayTeam', headerName: 'Away Team', flex: 1 },
    {
      field: 'commenceTime',
      headerName: 'Start Time',
      flex: 1,
      valueFormatter: (params) => new Date(params.value).toLocaleString(),
    },
  ];

    // Filter out the 'key' column
    const visibleColumns = columns.filter((column) => column.field !== 'id');

  const handleRowClick = (params: any) => {
    const { sportTitle, commenceTime } = params.row;
    navigate(`/dashboard/scores?sportTitle=${sportTitle}&commenceTime=${commenceTime}`);
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Events</h1>
      <div style={{ height: 600, width: '100%' }}>
        <DataGrid
          rows={events || []}
          columns={visibleColumns}
          loading={loading}
          getRowId={(row) => row.id}
          components={{ Toolbar: GridToolbar }}
          initialState={{
            pagination: {
              paginationModel: { pageSize: 10 },
            },
          }}
          pageSizeOptions={[5, 10, 25]}
          onRowClick={handleRowClick} // Navigate to ScoresPage with filters
        />
      </div>
    </div>
  );
}
