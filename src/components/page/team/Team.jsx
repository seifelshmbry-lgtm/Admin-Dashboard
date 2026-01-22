import React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { rows, columns } from "./data";

export default function Team() {
  return (
    <div style={{ height: 600, width: '100%' }}>
      <DataGrid rows={rows} columns={columns} />
    </div>
  );
}