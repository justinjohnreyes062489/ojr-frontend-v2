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

export default function DivisionDatatable({ data, isLoading }) {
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
  const [editDivision, setEditDivision] = React.useState("");
  const columns = [
    {
      field: "id",
      headerName: "No.",
      renderCell: (params) => params.api.getAllRowIds().indexOf(params.id) + 1,
      minWidth: 10,
    },
    {
      field: "division",
      headerName: "Division",
      flex: 1,
      minWidth: 400,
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
                value={editDivision}
                onChange={handleEditDivision}
                onKeyDown={(event) => {
                  console.log("Key down: ", event.key);
                  event.stopPropagation();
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
          <>{params.row.division}</>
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
            >
              Edit
            </Button>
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

  const handleEditDivision = (event) => {
    console.log(event.target.value);
    setEditDivision(event.target.value);
    setValue("division", event.target.value); // Update form value if needed
  };

  const handleEditClick = (row) => {
    setEditDivision(null);
    setEditRowId(row.id);
    setEditDivision(row.division);
    setIsEditing(true);
  };

  console.log(editDivision);
  const handleDeleteClick = (row) => {
    const id = row.id;
    try {
      AdminService.deleteDivision(id);
      setTimeout(() => {
        handleEditCancel();
        mutate("divisions");
      }, 1000);
    } catch (error) {
      const err_response = error?.response?.data;
      console.log(err_response);
    }
  };

  const handleEditCancel = () => {
    setEditRowId(null);
    setEditDivision(null);
    setIsEditing(false);
  };

  const onSubmitEdit = async (data) => {
    console.log(data);
    const id = data.id;
    delete data.id;
    try {
      AdminService.patchDivision(id, data);
      setTimeout(() => {
        handleEditCancel();
        mutate("divisions");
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
