import * as React from "react";
import { DataGrid } from "@mui/x-data-grid";
import Paper from "@mui/material/Paper";
import useSWR, { useSWRConfig } from "swr";
import UserService from "@/services/user.services";
import moment from "moment";
import { useRouter } from "next/navigation";
import { Button, Rating } from "@material-tailwind/react";
import { TextField } from "@mui/material";
import {
  CheckIcon,
  NoSymbolIcon,
  StopCircleIcon,
} from "@heroicons/react/24/solid";
import { useForm } from "react-hook-form";
import AdminService from "@/services/admin.services";

const paginationModel = { page: 0, pageSize: 10 };

export default function RequestTypeDatatable({ data, isLoading }) {
  const { mutate } = useSWRConfig();
  const {
    handleSubmit,
    register,
    watch,
    formState: { errors },
    setValue,
    reset,
  } = useForm({ shouldUnregister: true });

  const router = useRouter();
  const [isEditing, setIsEditing] = React.useState(false);
  const [rows, setRows] = React.useState(data);
  const [editRowId, setEditRowId] = React.useState(null);
  const [editName, setEditName] = React.useState("");
  const [submitStatus, setSubmitStatus] = React.useState(null);
  const columns = [
    {
      field: "id",
      headerName: "No.",
      renderCell: (params) => params.api.getAllRowIds().indexOf(params.id) + 1,
      minWidth: 10,
    },
    {
      field: "name",
      headerName: "Name",

      // Allows the column to grow and shrink
      minWidth: 400, // Minimum width for the column
      renderCell: (params) => {
        const isRowEditing = params.row.id === editRowId;
        return isRowEditing ? (
          <div>
            <form
              onSubmit={handleSubmit((data) => {
                // Modify the form data and add ID
                const modifiedData = {
                  ...data,
                  id: params.row.id,
                };
                // Call the onSubmit function with the modified data
                onSubmitEdit(modifiedData);
              })}
              className="flex gap-2 items-center"
            >
              <TextField
                size="small"
                className="h-fit"
                {...register("name", {
                  value: params.row.name,
                })}
                onKeyDown={(event) => {
                  console.log("Key down: ", event.key);
                  event.stopPropagation();
                }}
                htmlInput={{
                  style: { color: "white" }, // Text color white
                }}
                inputLabel={{
                  style: { color: "white" }, // Label color white
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: "white", // Border color white
                    },
                    "&:hover fieldset": {
                      borderColor: "white", // Border color white on hover
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "white", // Border color white when focused
                    },
                  },
                }}
              />
              <Button
                type="submit"
                variant="text"
                className="p-0  rounded-none"
              >
                <CheckIcon className="h-5 w-5 text-blue-500" />
              </Button>
              <Button
                variant="text"
                className="p-0  rounded-none"
                onClick={handleEditCancel}
              >
                <NoSymbolIcon className="h-5 w-5 text-red-500" />
              </Button>
            </form>
          </div>
        ) : (
          <>{params.row.name}</>
        );
      },
    },
    {
      field: "subtype",
      headerName: "SubTypes",
      flex: 1,
      width: 400,
      renderCell: (params) => {
        // Accessing the request_subtype array
        const subTypes = params.row?.request_subtype;

        return (
          <div>
            {subTypes && subTypes.length > 0 ? (
              subTypes.map((subType, index) => (
                <div key={subType.id}>
                  {index + 1}. {subType.name}
                </div>
              ))
            ) : (
              <span>No Subtypes Yet.</span>
            )}
          </div>
        );
      },
    },
    {
      field: "action",
      headerName: "Action",
      disableClickEventBubbling: true,
      width: 200,
      renderCell: (params) => {
        // Accessing the request_subtype array

        return (
          <div className="gap-2 flex flex-row justify-center items-center">
            <Button
              size="sm"
              className="rounded-none drop-shadow-sm"
              onClick={() => handleEditClick(params.row)}
              disabled={submitStatus === "loading"}
            >
              Edit
            </Button>
            <Button
              size="sm"
              color="red"
              className="rounded-none drop-shadow-sm"
              onClick={() => handleDeleteClick(params.row)}
              disabled={submitStatus === "loading"}
            >
              Delete
            </Button>
          </div>
        );
      },
    },
  ];

  const handleCellClick = (params) => {
    const { id } = params;
    console.log(id);
    router.push(`/admin/request-types/sub-types/${id}`);
  };

  const handleEditClick = (row) => {
    console.log(row);
    setEditRowId(row.id);
    setEditName(row.name);
    setIsEditing(true);
  };

  const handleDeleteClick = (row) => {
    const id = row.id;
    setSubmitStatus("loading");
    try {
      AdminService.deleteRequestType(id);

      setTimeout(() => {
        handleEditCancel();
        mutate("requestTypes");
      }, 1000);
    } catch (error) {
      const err_response = error?.response?.data;
      console.log(err_response);
    } finally {
      setSubmitStatus(null);
    }
  };

  const handleEditCancel = () => {
    setEditRowId(null);
    setEditName(null);
    setIsEditing(false);
  };

  const onSubmitEdit = async (data) => {
    console.log(data);
    const id = data.id;
    delete data.id;
    setSubmitStatus("loading");
    try {
      AdminService.editRequestType(id, data);
      setTimeout(() => {
        handleEditCancel();
        mutate("requestTypes");
      }, 1000);
    } catch (error) {
      const err_response = error?.response?.data;
      console.log(err_response);
    } finally {
      setSubmitStatus(null);
    }
  };

  // Dynamic row height function with minimum height
  const getRowHeight = (params) => {
    // Auto adjust the row height, but set a minimum height of 60px
    const contentHeight = "auto";
    const minHeight = 60;

    // Use Math.max to ensure the minimum height is respected
    return contentHeight;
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
        getRowHeight={getRowHeight}
        disableRowSelectionOnClick
        loading={isLoading}
        onCellClick={(params) => {
          params.field === "action" || params.row.name === "Other" || isEditing
            ? null
            : handleCellClick(params.row);
        }}
        sx={{
          borderRadius: "0px",
          border: "none",
          "& .MuiDataGrid-cell.Mui-selected": {
            backgroundColor: "rgba(0, 0, 0, 0.08)", // Highlight selected cell
          },
          "&.MuiDataGrid-root--densityCompact .MuiDataGrid-cell": { py: "8px" },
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
  );
}
