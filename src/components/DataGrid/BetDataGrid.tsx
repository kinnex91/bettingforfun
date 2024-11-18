import { 
  DataGrid, 
  GridColDef, 
  GridToolbar,
  GridValueGetterParams,
  GridRowModel,
  frFR
} from '@mui/x-data-grid';
import { Bet } from '../../types/models';
import DataGridContainer from './DataGridContainer';

const columns: GridColDef[] = [
  { 
    field: 'id', 
    headerName: 'ID', 
    width: 90,
    filterable: false 
  },
  {
    field: 'match',
    headerName: 'Match',
    flex: 1,
    minWidth: 200,
    valueGetter: (params) => {
      const match = params.row.match;
      return match ? `${match.teamA} vs ${match.teamB}` : '-';
    }
  },
  {
    field: 'prediction',
    headerName: 'Pronostic',
    flex: 1,
    minWidth: 150,
    editable: true,
    renderCell: (params) => {
      const prediction = params.value;
      if (!prediction?.scoreA && !prediction?.scoreB) return '-';
      return `${prediction.scoreA} - ${prediction.scoreB}`;
    }
  },
  {
    field: 'points',
    headerName: 'Points',
    flex: 1,
    minWidth: 120,
    type: 'number',
    editable: true,
    renderCell: (params) => (
      <span className={`px-2 py-1 rounded-full ${
        params.value > 0 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
      }`}>
        {params.value || 0}
      </span>
    )
  },
  {
    field: 'status',
    headerName: 'Statut',
    flex: 1,
    minWidth: 130,
    type: 'singleSelect',
    valueOptions: ['PENDING', 'SETTLED'],
    editable: true,
    renderCell: (params) => (
      <span className={`px-2 py-1 rounded-full text-sm ${
        params.value === 'SETTLED' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
      }`}>
        {params.value}
      </span>
    )
  },
  {
    field: 'createdAt',
    headerName: 'Date de création',
    flex: 1,
    minWidth: 180,
    type: 'dateTime',
    valueGetter: (params: GridValueGetterParams) => 
      params.row.createdAt ? new Date(params.row.createdAt) : null
  }
];

interface Props {
  bets: Bet[];
  loading: boolean;
  onRowClick?: (bet: Bet) => void;
  onEditCommit?: (newRow: Bet) => void;
  isAdmin?: boolean;
}

export default function BetDataGrid({ 
  bets = [], // Valeur par défaut pour éviter les erreurs
  loading, 
  onRowClick,
  onEditCommit,
  isAdmin = false 
}: Props) {
  // Fonction pour générer un ID unique si nécessaire
  const getRowId = (row: GridRowModel) => {
    return row.id || `bet-${Math.random().toString(36).substr(2, 9)}`;
  };

  return (
    <DataGridContainer>
      <DataGrid
        rows={Array.isArray(bets) ? bets : []}
        columns={columns}
        loading={loading}
        getRowId={getRowId}
        onRowClick={(params) => onRowClick?.(params.row)}
        localeText={frFR.components.MuiDataGrid.defaultProps.localeText}
        disableRowSelectionOnClick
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
            sortModel: [{ field: 'createdAt', sort: 'desc' }],
          },
          columns: {
            columnVisibilityModel: {
              matchId: false,
            },
          },
        }}
        pageSizeOptions={[5, 10, 25, 50]}
        editMode={isAdmin ? "row" : undefined}
        processRowUpdate={(newRow) => {
          onEditCommit?.(newRow as Bet);
          return newRow;
        }}
      />
    </DataGridContainer>
  );
}