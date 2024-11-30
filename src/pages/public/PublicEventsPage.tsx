import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { eventApi } from '../../services/api';
import { Event } from '../../types/models';
import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid';
import { CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'react-toastify'; // To display the message
import { useAuthStore } from '../../store/authStore'; // Assuming this handles login state
import CustomToolbar from './CustomToolbar';

export default function PublicEventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Extract query parameters
  const sportTitleFilter = searchParams.get('sportTitle');
  const { user } = useAuthStore(); // Get login state
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await eventApi.getAll();
        setEvents(data);

        // Apply filter if sportTitle is provided in query parameters
        if (sportTitleFilter) {
          const filtered = data.filter(
            (event) => event.sportTitle === sportTitleFilter
          );
          setFilteredEvents(filtered);
        } else {
          setFilteredEvents(data);
        }
      } catch (error) {
        console.error('Failed to fetch events:', error);
        setEvents([]);
        setFilteredEvents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [sportTitleFilter]);

  const handleRowClick = (params: { row: Event }) => {
    const { sportTitle, commenceTime, scores } = params.row;
    if (scores && scores.length > 0) {
      navigate(
        `/public_scores?sportTitle=${encodeURIComponent(
          sportTitle
        )}&commenceTime=${encodeURIComponent(commenceTime)}`
      );
    }
  };

  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 100 },
    { field: 'sportTitle', headerName: 'Sport', flex: 1, minWidth: 150, sortable: true },
    {
      field: 'homeTeam',
      headerName: 'Home Team',
      flex: 1,
      minWidth: 150,
      renderCell: (params) => {
        const event = params.row;
        const scores = event.scores;
        if (scores && scores.length === 2) {
          const homeScore = parseInt(scores[0].score, 10);
          const awayScore = parseInt(scores[1].score, 10);

          if (homeScore > awayScore) {
            return <span style={{ color: 'green', fontWeight: 'bold' }}>{event.homeTeam}</span>;
          } else if (homeScore < awayScore) {
            return <span style={{ color: 'red', fontWeight: 'bold' }}>{event.homeTeam}</span>;
          } else {
            return <span style={{ color: 'orange', fontWeight: 'bold' }}>{event.homeTeam}</span>;
          }
        }
        return event.homeTeam;
      },
    },
    {
      field: 'awayTeam',
      headerName: 'Away Team',
      flex: 1,
      minWidth: 150,
      renderCell: (params) => {
        const event = params.row;
        const scores = event.scores;
        if (scores && scores.length === 2) {
          const homeScore = parseInt(scores[0].score, 10);
          const awayScore = parseInt(scores[1].score, 10);

          if (awayScore > homeScore) {
            return <span style={{ color: 'green', fontWeight: 'bold' }}>{event.awayTeam}</span>;
          } else if (awayScore < homeScore) {
            return <span style={{ color: 'red', fontWeight: 'bold' }}>{event.awayTeam}</span>;
          } else {
            return <span style={{ color: 'orange', fontWeight: 'bold' }}>{event.awayTeam}</span>;
          }
        }
        return event.awayTeam;
      },
    },
    {
      field: 'commenceTime',
      headerName: 'Start Time',
      flex: 1,
      minWidth: 200,
      sortable: true,
      valueFormatter: (params) => new Date(params.value).toLocaleString(),
    },
    {
      field: 'hasScore',
      headerName: 'Score',
      width: 100,
      sortable: true,
      sortComparator: (v1, v2) => {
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

  const customToolbar = () => {
  
      // Block export for non-logged-in users
      return (
        <div className="flex justify-between items-center">
          <GridToolbar />
          <button
            onClick={() => toast.error('You need to be registered to access export functionality')}
            className="text-red-600 border border-red-600 px-2 py-1 rounded-md hover:bg-red-50"
          >
            Export
          </button>
        </div>
      );
    
    return <GridToolbar />;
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
          overflowX: 'auto', // Enable horizontal scrolling
        }}
      >
        <DataGrid
          rows={filteredEvents || []}
          columns={columns}
          loading={loading}
          getRowId={(row) => row.id}
          components={{ Toolbar: CustomToolbar }}
          slots={{
            toolbar: CustomToolbar,
          }}
          slotProps={{
            toolbar: { isAuthenticated },
          }}
          onRowClick={(params) => handleRowClick(params)}
          initialState={{
            sorting: {
              sortModel: [{ field: 'hasScore', sort: 'desc' }],
            },
            pagination: {
              paginationModel: { pageSize: 10 },
            },
            columns: {
              columnVisibilityModel: {
                id: false, // Hide the `id` column
              },
            }
          }}
          pageSizeOptions={[5, 10, 25]}
          disableRowSelectionOnClick
          sx={{
            '& .MuiDataGrid-virtualScroller': {
              overflowX: 'auto', // Ensure grid content scrolls horizontally
            },
            '& .MuiDataGrid-columnHeaders': {
              minWidth: 'fit-content', // Prevent column headers from shrinking
            },
            '& .MuiDataGrid-row:hover': {
              cursor: 'pointer',
              backgroundColor: '#f5f5f5',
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
