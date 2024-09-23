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
import { useState } from "react";
import Moment from "react-moment";
import useSWR from "swr";
import DataTable from "../user-tables/datagrid";
import StaffService from "@/services/staff.service";

const TABS = [
  {
    label: "All",
    value: "all",
  },
  {
    label: "Pending",
    value: "PENDING",
  },
  {
    label: "Ongoing",
    value: "ONGOING",
  },
  {
    label: "Completed",
    value: "COMPLETED",
  },
];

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

  const handleOnclick = () => {
    console.log("aw");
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
        <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
          <Tabs
            className="w-full md:w-max [&_ul]:!bg-transparent  [&_li]:!text-blue-gray-200"
            value={activeTab}
          >
            <TabsHeader
              indicatorProps={{
                className:
                  "bg-transparent border-b-2 border-blue-500 shadow-none rounded-none",
              }}
            >
              {TABS.map(({ label, value }) => {
                return (
                  <Tab
                    key={value}
                    value={value}
                    onClick={() => setActiveTab(value)}
                  >
                    &nbsp;&nbsp;{label}&nbsp;&nbsp;
                  </Tab>
                );
              })}
            </TabsHeader>
          </Tabs>
          <div className="w-full md:w-56">
            <Input
              label="Search"
              icon={
                <MagnifyingGlassIcon className="h-5 w-5 text-blue-gray-200" />
              }
              color="white"
            />
          </div>
        </div>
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
