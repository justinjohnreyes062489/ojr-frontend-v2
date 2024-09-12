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

const TABS = [
  {
    label: "All",
    value: "all",
  },
  {
    label: "Pending",
    value: "pending",
  },
  {
    label: "Ongoing",
    value: "ongoing",
  },
  {
    label: "Done",
    value: "done",
  },
];

const TABLE_HEAD = ["Request", "Status", "Assigned To", "Created Date"];

const TABLE_ROWS = [];

export default function UserTicketsTable() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("all");

  const getUserTickets = async () => {
    const response = await UserService.getUserTickets();
    return response.data;
  };

  const {
    data: tickets,
    isLoading,
    error,
    mutate,
    isValidating,
  } = useSWR("userTicket", getUserTickets);
  console.log(activeTab);
  console.log(tickets);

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
              My Tickets
            </Typography>
          </div>
          <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
            <Button
              className="flex items-center gap-3"
              size="sm"
              onClick={() => router.push("/add-ticket")}
            >
              <TicketIcon strokeWidth={2} className="h-4 w-4" /> Add Ticket
            </Button>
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
        <table className="mt-4 w-full min-w-max table-auto text-left">
          <thead>
            <tr>
              {TABLE_HEAD.map((head) => (
                <th key={head} className=" bg-black p-4">
                  <Typography
                    variant="small"
                    color="white"
                    className="font-normal leading-none opacity-90"
                  >
                    {head}
                  </Typography>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tickets?.map((items, index) => {
              const isLast = index === TABLE_ROWS.length - 1;
              const classes = isLast
                ? "p-4"
                : "p-4 border-b border-blue-gray-50";

              return (
                <tr
                  key={index}
                  onClick={handleOnclick}
                  className="hover:bg-blue-gray-600 hover:cursor-pointer transition-all duration-200 ease-in"
                >
                  <td className={classes}>
                    <div className="flex items-center gap-3">
                      <div className="flex flex-col">
                        <Typography
                          variant="small"
                          color="white"
                          className="font-normal"
                        >
                          {items.request_type}
                        </Typography>
                      </div>
                    </div>
                  </td>
                  <td className={classes}>
                    <div className="flex flex-col">
                      <Typography
                        variant="small"
                        color="white"
                        className="font-normal"
                      >
                        {items.status}
                      </Typography>
                    </div>
                  </td>
                  <td className={classes}>
                    {" "}
                    <Typography
                      variant="small"
                      color="white"
                      className="font-normal "
                    >
                      {" "}
                      {!items.assigned_to ? "N/A" : items.assigned_to}
                    </Typography>
                  </td>
                  <td className={`${classes} max-w-10`}>
                    <Typography
                      variant="small"
                      color="white"
                      className="font-normal"
                    >
                      {" "}
                      <Moment format="D MMM YYYY , h:mm A">
                        {items.date_created}
                      </Moment>
                    </Typography>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </CardBody>
      <CardFooter className="flex items-center justify-between  p-4">
        <Typography variant="small" color="blue-gray" className="font-normal">
          Page 1 of 10
        </Typography>
        <div className="flex gap-2">
          <Button variant="outlined" size="sm">
            Previous
          </Button>
          <Button variant="outlined" size="sm">
            Next
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
