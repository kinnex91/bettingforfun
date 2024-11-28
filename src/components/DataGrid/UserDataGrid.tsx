import React from 'react';
import {
  DataGrid,
  GridColDef,
  GridToolbar,
  GridValueGetterParams,
  GridRowModel,
  frFR,
} from '@mui/x-data-grid';
import { User } from '../../types/models';
import DataGridContainer from './DataGridContainer';

const columns: GridColDef[] = [
  { field: 'id', headerName: 'ID', width: 100 },
  { field: 'email', headerName: 'Email', flex: 1, minWidth: 150 },
  {
    field: 'username',
    headerName: "Nom d'utilisateur",
    flex: 1,
    minWidth: 200,
    editable: true,
    renderCell: (params) => params.value || '-',
  },
  {
    field: 'isEmailVerified',
    headerName: 'Email vérifié',
    minWidth: 150,
    type: 'boolean',
    renderCell: (params) => (
      <span
        className={`px-2 py-1 rounded-full text-sm ${
          params.value ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}
      >
        {params.value ? 'Oui' : 'Non'}
      </span>
    ),
  },
  {
    field: 'isValidated',
    headerName: 'Compte',
    minWidth: 150,
    type: 'boolean',
    editable: true,
    renderCell: (params) => (
      <span
        className={`px-2 py-1 rounded-full text-sm ${
          params.value ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
        }`}
      >
        {params.value ? 'Oui' : 'En attente'}
      </span>
    ),
  },
  {
    field: 'isAdmin',
    headerName: 'Admin',
    minWidth: 150,
    type: 'boolean',
    editable: true,
    renderCell: (params) => (
      <span
        className={`px-2 py-1 rounded-full text-sm ${
          params.value ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'
        }`}
      >
        {params.value ? 'Oui' : 'Non'}
      </span>
    ),
  },
  {
    field: 'totalPoints',
    headerName: 'Points',
    minWidth: 100,
    type: 'number',
    valueGetter: (params) => params.value || 0,
  },
  {
    field: 'inscriptionDateTimeInLong',
    headerName: 'Inscrit le',
    minWidth: 200,
    type: 'dateTime',
    valueGetter: (params) =>
      params.value ? new Date(parseInt(params.value) * 1000) : null,
    valueFormatter: (params) => {
      return params.value
        ? new Intl.DateTimeFormat('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          }).format(params.value)
        : '-';
    },
  },
  {
    field: 'lastLoginDate',
    headerName: 'Last connexion',
    minWidth: 200,
    type: 'dateTime',
    valueGetter: (params) => (params.value ? new Date(params.value) : null),
    valueFormatter: (params) => {
      return params.value
        ? new Intl.DateTimeFormat('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          }).format(params.value)
        : '-';
    },
  },
];


interface Props {
  users: User[];
  loading: boolean;
  onRowClick?: (user: User) => void;
  onEditCommit?: (newRow: User) => void;
}

export default function UserDataGrid({
  users = [],
  loading,
  onRowClick,
  onEditCommit,
}: Props) {
  const getRowId = (row: GridRowModel) => {
    return row.id || `user-${Math.random().toString(36).substr(2, 9)}`;
  };

  return (
    <DataGridContainer>
      <DataGrid
        rows={users}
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
            paginationModel: { pageSize: 10 },
          },
          sorting: {
            sortModel: [{ field: 'inscriptionDateTimeInLong', sort: 'desc' }],
          },
        }}
        pageSizeOptions={[5, 10, 25, 50]}
        editMode="row"
        processRowUpdate={(newRow) => {
          onEditCommit?.(newRow as User);
          return newRow;
        }}
        sx={{
          '& .MuiDataGrid-virtualScroller': {
            overflowX: 'auto',
          },
          '& .MuiDataGrid-columnHeaders': {
            minWidth: 'fit-content',
            whiteSpace: 'nowrap', // Prevent shrinking or wrapping of column headers
          },
        }}
      />
    </DataGridContainer>
  );
}
