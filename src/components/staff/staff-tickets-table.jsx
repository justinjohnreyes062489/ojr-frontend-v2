import {
  Card,
  CardHeader,
  Input,
  Typography,
  Button,
  CardBody,
} from "@material-tailwind/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Moment from "react-moment";
import useSWR from "swr";
import DataTable from "../data-tables/datagrid";
import StaffService from "@/services/staff.service";
import TableMenu from "../common/table-menu";
import { exportToExcel } from "react-json-to-excel";
import formatData from "@/utils/formatData";
import fileNameFormat from "@/utils/fileNameFormat";

const TABLE_HEAD = ["Request", "Status", "Assigned To", "Created Date"];

const TABLE_ROWS = [];

export default function StaffTicketsTable() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("all");

  const getStaffTickets = async () => {
    const response = await StaffService.getStaffTickets();
    return response.data;
  };

  const {
    data: tickets_data,
    isLoading: tickets_isLoading,
    error: tickets_error,
    isValidating: tickets_isValidating,
  } = useSWR("staffTickets", getStaffTickets);

  const handleInput = (e) => {
    console.log(e.target.value);
  };

  const handleActiveTab = (e) => {
    console.log(e);
    setActiveTab(e);
  };

  const handleExport = () => {
    exportToExcel(formatData(tickets_data), fileNameFormat("tickets"));
  };

  return (
    <Card className="h-full w-full min-w-[50dvw] bg-transparent shadow-none rounded-none">
      <CardHeader
        floated={false}
        shadow={false}
        className="rounded-none bg-transparent"
      >
        <div className="mb-8 flex items-center justify-between gap-8">
          <div>
            <Typography variant="h5" className="text-blue-gray-200">
              Staff Dashboard
            </Typography>
          </div>
          <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
            {/* <Button
              className="flex items-center gap-3"
              size="sm"
              onClick={() => router.push("/add-ticket")}
            >
              <TicketIcon strokeWidth={2} className="h-4 w-4" /> Add Ticket
            </Button> */}
          </div>
        </div>
        <TableMenu
          handleActiveTab={handleActiveTab}
          activeTab={activeTab}
          handleInput={handleInput}
          handleExport={handleExport}
        />
      </CardHeader>
      <CardBody className="pb-0 px-0">
        <DataTable
          data={tickets_data}
          isLoading={tickets_isLoading}
          admin={false}
          staff={true}
        />
      </CardBody>
    </Card>
  );
}
