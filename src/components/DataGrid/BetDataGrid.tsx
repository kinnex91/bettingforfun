import { 
  DataGrid, 
  GridColDef, 
  GridToolbar,
  GridValueGetterParams,
  frFR
} from '@mui/x-data-grid';
import { Bet } from '../../types/models';
import DataGridContainer from './DataGridContainer';

// ... rest of your column definitions ...

interface Props {
  bets: Bet[];
  loading: boolean;
  onRowClick?: (bet: Bet) => void;
  onEditCommit?: (newRow: Bet) => void;
  isAdmin?: boolean;
}

export default function BetDataGrid({ 
  bets, 
  loading, 
  onRowClick,
  onEditCommit,
  isAdmin = false 
}: Props) {
  return (
    <DataGridContainer>
      <DataGrid
        rows={bets}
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