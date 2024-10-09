import * as React from "react";
import { DataGrid } from "@mui/x-data-grid";
import Paper from "@mui/material/Paper";
import useSWR, { useSWRConfig } from "swr";
import moment from "moment";
import { Button, Rating } from "@material-tailwind/react";
import { useForm } from "react-hook-form";
import AdminService from "@/services/admin.services";

const paginationModel = { page: 0, pageSize: 10 };

export default function HolidaysDatatable({ data, isLoading }) {
  const { mutate } = useSWRConfig();

  const columns = [
    {
      field: "id",
      headerName: "No.",
      renderCell: (params) => params.api.getAllRowIds().indexOf(params.id) + 1,
      minWidth: 10,
    },
    {
      field: "date",
      headerName: "Date",
      minWidth: 200,
      valueGetter: (params) => {
        return moment(params).format("MMMM DD, YYYY");
      },
    },
    {
      field: "description",
      headerName: "Description",
      flex: 1,
      minWidth: 400,
    },
    {
      field: "action",
      headerName: "Action",
      disableClickEventBubbling: true,
      width: 150,
      renderCell: (params) => {
        // Accessing the request_subtype array

        return (
          <div className="gap-2 flex flex-row justify-center items-center">
            <Button
              size="sm"
              color="red"
              className="rounded-none drop-shadow-sm"
              onClick={() => handleDeleteClick(params.row)}
            >
              Delete
            </Button>
          </div>
        );
      },
    },
  ];

  const handleDeleteClick = (row) => {
    const id = row.id;
    console.log(id);
    try {
      AdminService.deleteHolidays(id);
      setTimeout(() => {
        mutate("holidays");
      }, 1000);
    } catch (error) {
      const err_response = error?.response?.data;
      console.log(err_response);
    }
  };

  // Dynamic row height function with minimum height
  const getRowHeight = (params) => {
    const contentHeight = "auto";
    return contentHeight;
  };

  return (
    <div className="relative h-full w-full  -z-10">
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
          getRowHeight={getRowHeight}
          disableRowSelectionOnClick
          loading={isLoading}
          sx={{
            borderRadius: "0px",
            zIndex: 0,
            border: "none",
            "& .MuiDataGrid-cell.Mui-selected": {
              backgroundColor: "rgba(0, 0, 0, 0.08)", // Highlight selected cell
            },
            "&.MuiDataGrid-root--densityCompact .MuiDataGrid-cell": {
              py: "8px",
            },
            "&.MuiDataGrid-root--densityStandard .MuiDataGrid-cell": {
              py: "10px",
            },
            "&.MuiDataGrid-root--densityComfortable .MuiDataGrid-cell": {
              py: "15px",
            },

            ".MuiDataGrid-cell:hover": {
              backgroundColor: "rgba(0, 0, 0, 0.1)",
              cursor: "default",
              // Optionally change background on hover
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
    </div>
  );
}
