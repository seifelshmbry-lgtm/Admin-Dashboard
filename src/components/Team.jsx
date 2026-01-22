import React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Box, useTheme, Typography } from '@mui/material';
import { AdminPanelSettingsOutlined, LockOpenOutlined, SecurityOutlined } from '@mui/icons-material';

const rows = [
  { id: 1, name: "Jon Snow", email: "jonsnow@gmail.com", age: 35, phone: "(665)121-5454", access: "Admin" },
  { id: 2, name: "Cersei Lannister", email: "cerseilannister@gmail.com", age: 42, phone: "(421)314-2288", access: "Admin" },
  { id: 3, name: "Jaime Lannister", email: "jaimelannister@gmail.com", age: 45, phone: "(422)982-6739", access: "Admin" },
  { id: 4, name: "Anya Stark", email: "anyastark@gmail.com", age: 16, phone: "(921)425-6742", access: "Manager" },
  { id: 5, name: "Daenerys Targaryen", email: "daenerystargaryen@gmail.com", age: 31, phone: "(421)787-1225", access: "Manager" },
  { id: 6, name: "Ever Melisandre", email: "evermelisandre@gmail.com", age: 150, phone: "(232)545-6483", access: "User" },
  { id: 7, name: "Ferrara Clifford", email: "ferraraclifford@gmail.com", age: 44, phone: "(543)124-0123", access: "User" },
  { id: 8, name: "Rossini Frances", email: "rossinifrances@gmail.com", age: 36, phone: "(222)444-5555", access: "User" },
  { id: 9, name: "Harvey Roxie", email: "harveyroxie@gmail.com", age: 65, phone: "(444)555-6239", access: "User" },
];

export default function Team() {
  const theme = useTheme();

  const columns = [
    { field: "id", headerName: "ID", flex: 1, headerAlign: "center", align: "center" },
    { field: "name", headerName: "Name", flex: 2, headerAlign: "center", align: "center" },
    { field: "email", headerName: "Email", flex: 2, headerAlign: "center", align: "center" },
    { field: "age", headerName: "Age", type: "number", flex: 1, headerAlign: "center", align: "center" },
    { field: "phone", headerName: "Phone", flex: 2, headerAlign: "center", align: "center" },
    {
      field: "access",
      headerName: "Access Level",
      flex: 2,
      headerAlign: "center",
      align: "center",
      renderCell: ({ row: { access } }) => {
        let bgColor = "";
        let IconComponent = null;

        if (access === "Admin") {
          bgColor = theme.palette.primary.dark;
          IconComponent = AdminPanelSettingsOutlined;
        } else if (access === "Manager") {
          bgColor = "#8e44ad";
          IconComponent = SecurityOutlined;
        } else if (access === "User") {
          bgColor = "#4caf50";
          IconComponent = LockOpenOutlined;
        }

        return (
          <Box
            sx={{
              p: "5px",
              width: "100px",
              textAlign: "center",
              borderRadius: "3px",
              display: 'flex',
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: bgColor,
            }}
          >
            <IconComponent fontSize="small" sx={{ mr: 1 }} />
            <Typography sx={{ fontSize: "12px" }} color="white" align="center">
              {access}
            </Typography>
          </Box>
        );
      }
    }
  ];

  return (
    <Box sx={{ height: 600, width: '98%', mx: 'auto', mt: 2 }}>
      <DataGrid
        rows={rows}
        // @ts-ignore
        columns={columns}
        pageSize={5}
        rowsPerPageOptions={[5]}
        disableSelectionOnClick
      />
    </Box>
  );
}







