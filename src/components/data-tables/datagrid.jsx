import * as React from "react";
import { DataGrid } from "@mui/x-data-grid";
import Paper from "@mui/material/Paper";
import moment from "moment";
import { useRouter } from "next/navigation";
import { StatusType } from "@/enums/roles";
import { Avatar, Tooltip, Typography } from "@material-tailwind/react";
import Moment from "react-moment";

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
      minWidth: 150,

      renderCell: (params) => {
        const status = params?.row.status;
        // You can access the row data using params.row
        return (
          <div>
            <div className="flex flex-row justify-start gap-1 items-center">
              <span
                className={`font-semibold ${
                  status === StatusType.NEW
                    ? "text-amber-900"
                    : status === StatusType.CANCELLED
                    ? "text-red-900"
                    : status === StatusType.INPROGRESS
                    ? "text-blue-900"
                    : status === StatusType.COMPLETED
                    ? "text-green-900"
                    : null
                }`}
              >
                {status === StatusType.INPROGRESS ? "IN PROGRESS" : status}
              </span>
              {params?.row?.status === "COMPLETED" ? (
                <>
                  <span className="flex  justify-center items-center">
                    {params.row?.rate ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        class="cursor-pointer text-light-blue-800 w-4 h-4 mb-0.5 mr-0.5"
                      >
                        <path
                          d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                        ></path>
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        class="cursor-pointer text-blue-gray-500  w-4 h-4 mb-0.5 mr-0.5"
                        stroke-width="1.5"
                        stroke="currentColor"
                      >
                        <path
                          d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></path>
                      </svg>
                    )}

                    <span>{params.row?.rate ?? "0"}</span>
                  </span>
                </>
              ) : null}
            </div>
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
            renderCell: (params) => {
              const photo_id = params?.row?.user?.photo_id;
              return (
                <div className="flex items-center h-full gap-2">
                  <Tooltip
                    placement="bottom"
                    className="border border-blue-gray-50 bg-white p-2 shadow-xl shadow-black/10"
                    content={
                      <div className="max-w-60">
                        <img
                          src={photo_id ? photo_id : "/default-profile.jpg"}
                        />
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
                    title={`${params?.row?.user?.first_name} ${params?.row?.user?.last_name}`}
                  >
                    {params?.row?.user?.first_name}{" "}
                    {params?.row?.user?.last_name}
                  </Typography>
                </div>
              );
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
      renderCell: (params) => {
        const photo_id = params?.row?.assigned_to_info?.photo_id;
        return (
          <div className="flex items-center h-full gap-2">
            {params?.row?.assigned_to_info ? (
              <Tooltip
                placement="bottom"
                className="border border-blue-gray-50 bg-white px-4 py-3 shadow-xl shadow-black/10"
                content={
                  <div className="max-w-52">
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
            ) : null}

            <Typography
              className={`text-sm`}
              title={params?.row?.assigned_to || "N/A"}
            >
              {params?.row?.assigned_to ?? "N/A"}
            </Typography>
          </div>
        );
      },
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
    {
      field: "date_deadline",
      headerName: "Deadline",
      flex: 1,
      minWidth: 120, // Adjusted minimum width for better visibility
      renderCell: (params) => {
        const status = params?.row?.status;
        const deadline = moment(params.row.date_deadline);
        const currentDay = moment(params.row.current_day);
        const defaultValue = moment(params.row.date_deadline).format(
          "D MMM YYYY, h:mm A"
        );
        const isAfter = currentDay.isAfter(deadline);
        console.log(isAfter);
        return (
          <div className="flex items-center h-full">
            <Typography
              className={`text-sm ${
                status === StatusType.INPROGRESS && isAfter
                  ? "text-red-600 font-semibold"
                  : null
              }`}
              title={defaultValue}
            >
              {params.row.date_deadline ? (
                <Moment format="D MMM YYYY, h:mm A">{defaultValue}</Moment>
              ) : (
                "N/A"
              )}
            </Typography>
          </div>
        );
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
