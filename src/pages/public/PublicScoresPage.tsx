import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { eventApi } from '../../services/api';
import { Event } from '../../types/models';
import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid';
import CustomToolbar from './CustomToolbar';

export default function ScoresPage() {
  const [scores, setScores] = useState<Event[]>([]);
  const [filteredScores, setFilteredScores] = useState<Event[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchParams] = useSearchParams();

  // Get sportTitle and commenceTime from query parameters
  const sportTitleFilter = searchParams.get('sportTitle');
  const commenceTimeFilter = searchParams.get('commenceTime');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  useEffect(() => {
    const fetchScores = async () => {
      try {
        const data = await eventApi.getAllWithScores();
        setScores(data);

        // Apply filtering after fetching the data
        const filtered = data.filter((event: { sportTitle: string; commenceTime: string | number | Date; }) => {
          const matchesSportTitle = sportTitleFilter
            ? event.sportTitle === sportTitleFilter
            : true;

          const matchesCommenceTime = commenceTimeFilter
            ? new Date(event.commenceTime).toISOString() === commenceTimeFilter
            : true;

          return matchesSportTitle && matchesCommenceTime;
        });

        setFilteredScores(filtered);
      } catch (error) {
        console.error('Failed to fetch scores:', error);
        setScores([]);
        setFilteredScores([]);
      } finally {
        setLoading(false);
      }
    };

    fetchScores();
  }, [sportTitleFilter, commenceTimeFilter]);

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

        // Determine the color for each score
        const team1 = scores[0];
        const team2 = scores[1];

        const team1Score = parseInt(team1?.score || '0', 10);
        const team2Score = parseInt(team2?.score || '0', 10);

        let team1Style = {};
        let team2Style = {};

        if (team1Score === team2Score) {
          team1Style = team2Style = { color: 'orange', fontWeight: 'bold' }; // Draw
        } else if (team1Score > team2Score) {
          team1Style = { color: 'green', fontWeight: 'bold' }; // Winner
          team2Style = { color: 'red', fontWeight: 'bold' }; // Loser
        } else {
          team1Style = { color: 'red', fontWeight: 'bold' }; // Loser
          team2Style = { color: 'green', fontWeight: 'bold' }; // Winner
        }

        return (
          <div>
            <div style={team1Style}>
              {team1?.name}: {team1?.score}
            </div>
            <div style={team2Style}>
              {team2?.name}: {team2?.score}
            </div>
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
          rows={filteredScores || []}
          columns={columns}
          loading={loading}
          getRowId={(row) => row.id}
          components={{ Toolbar: GridToolbar }}
          slots={{
            toolbar: CustomToolbar,
          }}
          slotProps={{
            toolbar: { isAuthenticated },
          }}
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
