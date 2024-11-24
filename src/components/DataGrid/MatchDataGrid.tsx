import { 
  DataGrid, 
  GridColDef, 
  GridToolbar,
  GridValueGetterParams,
  GridRowModel,
  frFR
} from '@mui/x-data-grid';
import { Match } from '../../types/models';
import DataGridContainer from './DataGridContainer';

const columns: GridColDef[] = [
  { 
    field: 'id', 
    headerName: 'ID', 
    width: 90,
    filterable: false 
  },
  {
    field: 'tournament',
    headerName: 'Tournament',
    flex: 1,
    minWidth: 180,
    valueGetter: (params: GridValueGetterParams) => params.row.tournament?.name || '-',
  },
  { 
    field: 'teamA', 
    headerName: 'Team A', 
    flex: 1,
    minWidth: 180,
    editable: true
  },
  { 
    field: 'teamB', 
    headerName: 'Team B', 
    flex: 1,
    minWidth: 180,
    editable: true
  },
  {
    field: 'dateMatch',
    headerName: 'Match Date',
    flex: 1,
    minWidth: 180,
    type: 'dateTime',
    editable: true,
    valueGetter: (params: GridValueGetterParams) => 
      params.value ? new Date(params.value) : null,
  },
  {
    field: 'quoteTeamA',
    headerName: 'Odds A',
    type: 'number',
    width: 110,
    editable: true,
    valueFormatter: (params) => params.value
  },
  {
    field: 'quoteTeamB',
    headerName: 'Odds B',
    type: 'number',
    width: 110,
    editable: true,
    valueFormatter: (params) => params.value
  },
  {
    field: 'quoteDraw',
    headerName: 'Odds Draw',
    type: 'number',
    width: 110,
    editable: true,
    valueFormatter: (params) => params.value
  },
  {
    field: 'score',
    headerName: 'Score',
    flex: 1,
    minWidth: 130,
    editable: false,
    renderCell: (params) => {
      const match = params.row;
      if (match.finalScoreA === null || match.finalScoreB === null) {
        return <span className="text-gray-500">Not played</span>;
      }
      return (
        <span className="font-medium">
          {match.finalScoreA} - {match.finalScoreB}
        </span>
      );
    }
  },
  {
    field: 'status',
    headerName: 'Status',
    flex: 1,
    minWidth: 130,
    editable: false,
    renderCell: (params) => {
      const match = params.row;
      const matchDate = new Date(match.dateMatch);
      const now = new Date();
      
      let status = 'UPCOMING';
      let colorClass = 'bg-blue-100 text-blue-800';
      
      if (match.finalScoreA !== null) {
        status = 'FINISHED';
        colorClass = 'bg-green-100 text-green-800';
      } else if (matchDate < now) {
        status = 'IN PROGRESS';
        colorClass = 'bg-yellow-100 text-yellow-800';
      }
      
      return (
        <span className={`px-2 py-1 rounded-full text-sm ${colorClass}`}>
          {status}
        </span>
      );
    }
  }
];

interface Props {
  matches: Match[];
  loading: boolean;
  onRowClick?: (match: Match) => void;
  onEditCommit?: (newRow: Match) => void;
  isAdmin?: boolean;
}

export default function MatchDataGrid({ 
  matches = [], 
  loading, 
  onRowClick,
  onEditCommit,
  isAdmin = false 
}: Props) {
  const getRowId = (row: GridRowModel) => {
    return row.id || `match-${Math.random().toString(36).substr(2, 9)}`;
  };

  return (
    <DataGridContainer>
      <DataGrid
        rows={matches || []}
        columns={columns}
        loading={loading}
        onRowClick={(params) => onRowClick?.(params.row)}
        localeText={frFR.components.MuiDataGrid.defaultProps.localeText}
        disableRowSelectionOnClick
        getRowId={getRowId}
        slots={{ toolbar: GridToolbar }}
        slotProps={{
          toolbar: {
            showQuickFilter: true,
            quickFilterProps: { debounceMs: 500 },
          },
        }}
        initialState={{
          pagination: {
            paginationModel: { pageSize: 10 }
          },
          sorting: {
            sortModel: [{ field: 'dateMatch', sort: 'desc' }],
          },
        }}
        pageSizeOptions={[5, 10, 25, 50]}
        editMode={isAdmin ? "row" : undefined}
        processRowUpdate={(newRow) => {
          onEditCommit?.(newRow as Match);
          return newRow;
        }}
      />
    </DataGridContainer>
  );
}