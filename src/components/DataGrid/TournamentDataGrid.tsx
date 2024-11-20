import { 
  DataGrid, 
  GridColDef, 
  GridToolbar,
  GridValueGetterParams,
  GridRowModel,
  frFR
} from '@mui/x-data-grid';
import { Tournament } from '../../types/models';
import DataGridContainer from './DataGridContainer';

const columns: GridColDef[] = [
  { 
    field: 'id', 
    headerName: 'ID', 
    width: 90,
    filterable: false 
  },
  { 
    field: 'name', 
    headerName: 'Nom', 
    flex: 1,
    minWidth: 200,
    editable: true
  },
  {
    field: 'tournamentCategory',
    headerName: 'Catégorie',
    flex: 1,
    minWidth: 150,
    editable: true,
    renderCell: (params) => params.value || '-'
  },
  {
    field: 'sportCategory',
    headerName: 'Sport',
    flex: 1,
    minWidth: 150,
    editable: true,
    renderCell: (params) => params.value || '-'
  },
  {
    field: 'tournamentDescription',
    headerName: 'Description',
    flex: 1,
    minWidth: 200,
    editable: true,
    renderCell: (params) => params.value || '-'
  },
  { 
    field: 'startDate', 
    headerName: 'Date de début', 
    flex: 1,
    minWidth: 150,
    type: 'date',
    valueGetter: (params: GridValueGetterParams) => 
      params.row.startDate ? new Date(params.row.startDate) : null,
    editable: true
  },
  { 
    field: 'endDate', 
    headerName: 'Date de fin', 
    flex: 1,
    minWidth: 150,
    type: 'date',
    valueGetter: (params: GridValueGetterParams) => 
      params.row.endDate ? new Date(params.row.endDate) : null,
    editable: true
  },
  { 
    field: 'status',
    headerName: 'Statut',
    flex: 1,
    minWidth: 130,
    type: 'singleSelect',
    valueOptions: ['UPCOMING', 'ONGOING', 'FINISHED'],
    editable: true,
    renderCell: (params) => {
      const tournament = params.row as Tournament;
      const now = new Date();
      const startDate = tournament.startDate ? new Date(tournament.startDate) : null;
      const endDate = tournament.endDate ? new Date(tournament.endDate) : null;

      let displayStatus = 'À venir';
      let colorClass = 'bg-blue-100 text-blue-800';

      if (startDate && endDate) {
        if (now > endDate) {
          displayStatus = 'Terminé';
          colorClass = 'bg-gray-100 text-gray-800';
        } else if (now >= startDate && now <= endDate) {
          displayStatus = 'En cours';
          colorClass = 'bg-green-100 text-green-800';
        }
      }

      return (
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${colorClass}`}>
          {displayStatus}
        </span>
      );
    }
  }
];

interface Props {
  tournaments: Tournament[];
  loading: boolean;
  onRowClick?: (tournament: Tournament) => void;
  onEditCommit?: (newRow: Tournament) => void;
  isAdmin?: boolean;
}

export default function TournamentDataGrid({ 
  tournaments, 
  loading, 
  onRowClick,
  onEditCommit,
  isAdmin = false 
}: Props) {
  const getRowId = (row: GridRowModel) => {
    return row.id || `tournament-${Math.random().toString(36).substr(2, 9)}`;
  };

  return (
    <DataGridContainer>
      <DataGrid
        rows={tournaments || []}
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
            sortModel: [{ field: 'startDate', sort: 'desc' }],
          },
          columns: {
            columnVisibilityModel: {
              tournamentDescription: false,
            },
          },
        }}
        pageSizeOptions={[5, 10, 25, 50]}
        editMode={isAdmin ? "row" : undefined}
        processRowUpdate={(newRow) => {
          onEditCommit?.(newRow as Tournament);
          return newRow;
        }}
      />
    </DataGridContainer>
  );
}