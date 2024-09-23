import * as React from "react";
import { DataGrid } from "@mui/x-data-grid";
import Paper from "@mui/material/Paper";
import useSWR from "swr";
import UserService from "@/services/user.services";
import moment from "moment";
import { useRouter } from "next/navigation";
import { Rating } from "@material-tailwind/react";

const paginationModel = { page: 0, pageSize: 10 };

export default function DataTable({
  data,
  isLoading,
  admin = false,
  staff = false,
}) {
  const router = useRouter();

  const columns = [
    {
      field: "id",
      headerName: "Ticket No.",
      // Allows the column to grow and shrink
      minWidth: 20, // Minimum width for the column
    },
    {
      field: "request_type",
      headerName: "Request Type",
      flex: 1, // Allows the column to grow and shrink
      minWidth: 250, // Minimum width for the column
    },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
      renderCell: (params) => {
        // You can access the row data using params.row
        return (
          <div className="flex gap-1 items-center ">
            {params.row?.status}
            {params?.row?.status === "COMPLETED" ? (
              <Rating
                value={params.row?.rate}
                className="[&_svg]:h-4 [&_svg]:w-5 "
                readonly
              />
            ) : null}{" "}
          </div>
        );
      },
    },

    ...(admin || staff
      ? [
          {
            field: "user",
            headerName: "Requester",
            flex: 1,
            minWidth: 120,
            valueGetter: (params) => {
              return `${params?.first_name || "N/A"} ${
                params?.last_name || "N/A"
              }`;
            },
          },
          {
            field: "user_division",
            headerName: "Division",
            flex: 1,
            minWidth: 120,
            valueGetter: (params, row) => {
              console.log(row?.user);
              return row?.user?.division;
            },
          },
        ]
      : []),
    {
      field: "assigned_to",
      headerName: "Assigned To",
      flex: 1,
      minWidth: 90,
      valueGetter: (value, row) => `${row.assigned_to || "N/A"}`,
    },
    {
      field: "date_created",
      headerName: "Date Requested",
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

    if (admin) {
      router.push(`/admin/ticket-details/${row.id}`);
    } else if (staff) {
      router.push(`/staff-ticket-details/${row.id}`);
    } else {
      router.push(`/ticket-details/${row.id}`);
    }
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
            backgroundColor: "rgba(0, 0, 0, 0.08)", // Highlight selected cell
          },
          ".MuiDataGrid-cell:hover": {
            backgroundColor: "rgba(0, 0, 0, 0.1)",
            cursor: "pointer", // Optionally change background on hover
          },

          "& .MuiDataGrid-columnHeader": {
            backgroundColor: "black",
            color: "white",
            borderRadius: "0px !important",
            overflow: "hidden",
          },
          "& .MuiDataGrid-columnHeader .MuiDataGrid-sortIcon": {
            color: "white", // Default color for icons
          },
          "& .MuiDataGrid-columnHeader .MuiDataGrid-sortIcon:hover": {
            color: "white", // Color when hovering over the icon
          },
          "& .MuiDataGrid-columnHeader .MuiDataGrid-sortIcon.Mui-active": {
            color: "white", // Color when the icon is active (clicked)
          },
          "& .MuiDataGrid-cell": {
            color: "white",
          },

          "& .MuiDataGrid-footerContainer": {
            color: "white",
          },
          "& .MuiDataGrid-footerPagination": {
            color: "white",
          },
          "& .MuiDataGrid-root": {
            backgroundColor: "#e0e0e0", // Change the color of the empty space around the grid
          },
          "& .MuiPaginationItem-root svg": {
            color: "#fff", // Change color of pagination arrows
          },
          "& .MuiPagination-ul": {
            color: "#fff", // Change text color for pagination items
          },
          "& .MuiPagination-select": {
            color: "#fff", // Pagination dropdown text color
          },
          "& .MuiSelect-icon": {
            color: "#fff", // Dropdown arrow icon color
          },
          "& .MuiInputBase-root": {
            color: "#fff", // Text color for the input fields
            "& .MuiInputBase-input": {
              color: "#fff", // Ensures input text color is white
            },
          },
          "& .MuiTablePagination-actions": {
            "& .MuiIconButton-root": {
              color: "#fff", // Color for the pagination action buttons (arrows)
            },
            "& .MuiSelect-icon": {
              color: "#fff", // Color for the pagination dropdown arrow icon
            },
          },
          "& .MuiTablePagination-select": {
            "& .MuiInputBase-input": {
              color: "#fff", // Text color inside the select input
            },
          },
        }}
      />
    </Paper>
  );
}
