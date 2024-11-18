import { 
  DataGrid, 
  GridColDef, 
  GridToolbar,
  GridValueGetterParams,
  frFR
} from '@mui/x-data-grid';
import { Match } from '../../types/models';
import DataGridContainer from './DataGridContainer';

// ... rest of your column definitions ...

interface Props {
  matches: Match[];
  loading: boolean;
  onRowClick?: (match: Match) => void;
  onEditCommit?: (newRow: Match) => void;
  isAdmin?: boolean;
}

export default function MatchDataGrid({ 
  matches, 
  loading, 
  onRowClick,
  onEditCommit,
  isAdmin = false 
}: Props) {
  return (
    <DataGridContainer>
      <DataGrid
        rows={matches}
        columns={columns}
        loading={loading}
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