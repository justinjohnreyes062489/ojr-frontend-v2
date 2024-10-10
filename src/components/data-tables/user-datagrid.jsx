import * as React from "react";
import { DataGrid } from "@mui/x-data-grid";
import Paper from "@mui/material/Paper";
import useSWR from "swr";
import UserService from "@/services/user.services";
import moment from "moment";
import { useRouter } from "next/navigation";
import { Avatar, Rating, Tooltip, Typography } from "@material-tailwind/react";

const paginationModel = { page: 0, pageSize: 10 };

export default function UserDataTable({ data, isLoading }) {
  console.log(data);
  const router = useRouter();

  const columns = [
    {
      field: "id",
      headerName: "No.",
      renderCell: (params) => params.api.getAllRowIds().indexOf(params.id) + 1,
    },
    {
      field: "email",
      headerName: "Email",
      flex: 1, // Allows the column to grow and shrink
      minWidth: 250, // Minimum width for the column
    },
    {
      field: "fullname",
      headerName: "Name",
      flex: 1,
      renderCell: (params) => {
        const photo_id = params?.row?.user?.photo_id;
        return (
          <div className="flex items-center h-full gap-2">
            <Tooltip
              placement="bottom"
              className="border border-blue-gray-50 bg-white p-2 shadow-xl shadow-black/10"
              content={
                <div className="max-w-60">
                  <img src={photo_id ? photo_id : "/default-profile.jpg"} />
                </div>
              }
            >
              <Avatar
                variant="circular"
                alt="user 1"
                className="border-2 border-white hover:z-10 focus:z-10"
                src={photo_id ? photo_id : "/default-profile.jpg"}
                size="sm"
              />
            </Tooltip>
            <Typography
              className={`text-sm`}
              title={`${params?.row?.first_name} ${params?.row?.last_name}`}
            >
              {params?.row?.first_name} {params?.row?.last_name}
            </Typography>
          </div>
        );
      },
    },

    {
      field: "role",
      headerName: "Role",
      flex: 1,
      minWidth: 90,
    },
    {
      field: "division",
      headerName: "Division",
      flex: 1,
      minWidth: 90,
    },
    {
      field: "date_joined",
      headerName: "Date Created",
      flex: 1,
      minWidth: 120, // Adjusted minimum width for better visibility
      valueGetter: (params) => {
        return moment(params).format("D MMM YYYY, h:mm A");
      },
    },
  ];

  const handleCellClick = (params) => {
    const { row } = params;
    console.log(row.id, "rowid");

    router.push(`/admin/users/${row.id}`);
  };

  console.log(data, "from datagrid");
  return (
    <Paper
      sx={{
        height: "fit",
        width: "100%",
        backgroundColor: "transparent",
        boxShadow: "none",
        borderRadius: "0px",
        border: "0px",
      }}
    >
      <DataGrid
        rows={data}
        columns={columns}
        initialState={{ pagination: { paginationModel } }}
        pageSizeOptions={[5, 10, 50]}
        disableColumnMenu
        disableRowExpand
        autoHeight
        loading={isLoading}
        disableRowSelectionOnClick
        onCellClick={handleCellClick}
        sx={{
          borderRadius: "0px",
          border: "none",
          "& .MuiDataGrid-cell.Mui-selected": {
            backgroundColor: "black", // Highlight selected cell
          },
          ".MuiDataGrid-cell:hover": {
            backgroundColor: "rgba(0, 0, 0, 0.1)",
            cursor: "pointer", // Optionally change background on hover
          },

          "& .MuiDataGrid-columnHeader": {
            backgroundColor: "rgb(25 118 210)",
            color: "white",
            borderRadius: "0px !important",
            overflow: "hidden",
          },
          "& .MuiDataGrid-columnHeader .MuiDataGrid-sortIcon": {
            color: "black", // Default color for icons
          },
          "& .MuiDataGrid-columnHeader .MuiDataGrid-sortIcon:hover": {
            color: "black", // Color when hovering over the icon
          },
          "& .MuiDataGrid-columnHeader .MuiDataGrid-sortIcon.Mui-active": {
            color: "black", // Color when the icon is active (clicked)
          },
          "& .MuiDataGrid-cell": {
            color: "black",
          },

          "& .MuiDataGrid-footerContainer": {
            color: "black",
          },
          "& .MuiDataGrid-footerPagination": {
            color: "black",
          },
          "& .MuiDataGrid-root": {
            backgroundColor: "black", // Change the color of the empty space around the grid
          },
          "& .MuiPaginationItem-root svg": {
            color: "black", // Change color of pagination arrows
          },
          "& .MuiPagination-ul": {
            color: "black", // Change text color for pagination items
          },
          "& .MuiPagination-select": {
            color: "black", // Pagination dropdown text color
          },
          "& .MuiSelect-icon": {
            color: "black", // Dropdown arrow icon color
          },
          "& .MuiInputBase-root": {
            color: "black", // Text color for the input fields
            "& .MuiInputBase-input": {
              color: "black", // Ensures input text color is white
            },
          },
          "& .MuiTablePagination-actions": {
            "& .MuiIconButton-root": {
              color: "black", // Color for the pagination action buttons (arrows)
            },
            "& .MuiSelect-icon": {
              color: "black", // Color for the pagination dropdown arrow icon
            },
          },
          "& .MuiTablePagination-select": {
            "& .MuiInputBase-input": {
              color: "black", // Text color inside the select input
            },
          },
          "& .MuiTablePagination-selectLabel": {
            color: "black", // Change label color
          },
          "& .MuiTablePagination-displayedRows": {
            color: "black", // Change label color
          },
          "& .MuiDataGrid-cell": {
            borderBottom: "1px solid rgb(38 50 56)", // Change row separator color
          },
        }}
      />
    </Paper>
  );
}
