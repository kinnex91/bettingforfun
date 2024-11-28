import React, { useEffect, useState } from 'react';
import { eventApi } from '../../services/api';
import { Score } from '../../types/models';
import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid';
import { useParams } from 'react-router-dom';

export default function ScoresPage() {
  const { eventId } = useParams<{ eventId: string }>();
  const [scores, setScores] = useState<Score[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchScores = async () => {
      if (!eventId) return;
      try {
        const data = await eventApi.getScores(eventId);
        setScores(data);
      } catch (error) {
        console.error('Failed to fetch scores:', error);
        setScores([]);
      } finally {
        setLoading(false);
      }
    };

    fetchScores();
  }, [eventId]);

  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 150 },
    { field: 'name', headerName: 'Team', flex: 1 },
    { field: 'score', headerName: 'Score', flex: 1 },
  ];

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Scores</h1>
      <div style={{ height: 600, width: '100%' }}>
        <DataGrid
          rows={scores}
          columns={columns}
          loading={loading}
          getRowId={(row) => row.id}
          components={{ Toolbar: GridToolbar }}
          initialState={{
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
