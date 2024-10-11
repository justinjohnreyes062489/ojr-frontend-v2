import UserService from "@/services/user.services";
import { MagnifyingGlassIcon, TicketIcon } from "@heroicons/react/24/outline";
import { PencilIcon, UserPlusIcon } from "@heroicons/react/24/solid";
import {
  Card,
  CardHeader,
  Input,
  Typography,
  Button,
  CardBody,
  Chip,
  CardFooter,
  Tabs,
  TabsHeader,
  Tab,
  Avatar,
  IconButton,
  Tooltip,
} from "@material-tailwind/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Moment from "react-moment";
import useSWR from "swr";
import DataTable from "../data-tables/datagrid";
import TableMenu from "../common/table-menu";
import formatData from "@/utils/formatData";
import fileNameFormat from "@/utils/fileNameFormat";
import { exportToExcel } from "react-json-to-excel";

export default function UserTicketsTable() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("ALL");
  const [search, setSearch] = useState("");

  const getUserTickets = async () => {
    const response = await UserService.getUserTickets(activeTab, search);
    return response.data;
  };

  const {
    data: tickets_data,
    isLoading: tickets_isLoading,
    error: tickets_error,
    isValidating: tickets_isValidating,
    mutate,
  } = useSWR("userTicket", getUserTickets);

  const handleInput = (e) => {
    console.log(e.target.value);
    setSearch(e.target.value);
  };

  const handleActiveTab = (e) => {
    console.log(e);
    setActiveTab(e);
  };

  const handleExport = () => {
    exportToExcel(formatData(tickets_data.tickets), fileNameFormat("tickets"));
  };

  useEffect(() => {
    mutate();
  }, [activeTab, search]);

  return (
    <Card className="h-full w-full min-w-[50dvw] bg-transparent shadow-none rounded-none">
      <CardHeader
        floated={false}
        shadow={false}
        className="rounded-none bg-transparent "
      >
        <div className="mb-2.5 flex items-center justify-between gap-8">
          <div>
            <Typography variant="h5" className="text-blue-gray-900 uppercase">
              Dashboard
            </Typography>
          </div>
          <div>
            {!tickets_data?.has_pending_rate ? (
              <Button
                className="flex items-center gap-3 rounded-none bg-green-700"
                size="sm"
                onClick={() => {
                  const params = new URLSearchParams();
                  params.set(
                    "has_pending_rate",
                    tickets_data?.has_pending_rate
                  );
                  router.push(`/add-ticket?${params.toString()}`);
                }}
              >
                <TicketIcon strokeWidth={2} className="h-4 w-4" /> Request
                Ticket
              </Button>
            ) : (
              <Button
                className="flex items-center gap-3 rounded-none pointer-events-none opacity-55 cursor-not-allowed"
                size="sm"
                color="red"
              >
                <TicketIcon strokeWidth={2} className="h-4 w-4" /> Has Pending
                Rating
              </Button>
            )}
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
        <DataTable data={tickets_data?.tickets} isLoading={tickets_isLoading} />
      </CardBody>
    </Card>
  );
}
