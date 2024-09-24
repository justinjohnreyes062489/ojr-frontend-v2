"use client";

import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Input,
  Checkbox,
  Button,
  Select,
  Option,
  Avatar,
  Tooltip,
  Tabs,
  TabsHeader,
  Tab,
} from "@material-tailwind/react";
import useSWR from "swr";
import UserService from "@/services/user.services";
import Image from "next/image";
import UserTicketsTable from "@/components/user/user-tickets-table";
import DataTable from "@/components/data-tables/datagrid";
import { TicketIcon } from "@heroicons/react/24/outline";
import { MagnifyingGlassCircleIcon } from "@heroicons/react/24/solid";
import AdminService from "@/services/admin.services";

const TABS = [
  {
    label: "All",
    value: "ALL",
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

const TABLE_HEAD = [
  "Request",
  "Status",
  "Requester",
  "Requester Division",
  "Assigned To",
  "Created Date",
];

const TABLE_ROWS = [];

const AdminTickets = () => {
  const [activeTab, setActiveTab] = useState("ALL");

  const adminGetTickets = async () => {
    const response = await AdminService.adminGetTickets();
    return response.data;
  };

  const {
    data: ticket_data,
    isLoading: ticket_isLoading,
    error: ticket_error,
    isValidating: ticket_isValidating,
  } = useSWR("adminTickets", adminGetTickets);

  return (
    <>
      <main className="flex min-h-screen flex-row gap-5 justify-center items-start ">
        <Card className=" h-full w-full min-w-[50dvw] max-w-[70dvw]  bg-blue-gray-500/10 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10  shadow-none p-3">
          <CardHeader
            floated={false}
            shadow={false}
            className="rounded-none bg-transparent"
          >
            <div className="mb-8 flex items-center justify-between gap-8">
              <div>
                <Typography
                  variant="h5"
                  className="text-blue-gray-200 uppercase"
                >
                  Dashboard
                </Typography>
              </div>
              {/* <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                <Button
                  className="flex items-center gap-3"
                  size="sm"
                  onClick={() => router.push("/add-ticket")}
                >
                  <TicketIcon strokeWidth={2} className="h-4 w-4" /> Add Ticket
                </Button>
              </div> */}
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
                    <MagnifyingGlassCircleIcon className="h-5 w-5 text-blue-gray-200" />
                  }
                  color="white"
                />
              </div>
            </div>
          </CardHeader>
          <CardBody className="pb-0 px-0">
            <DataTable
              data={ticket_data}
              isLoading={ticket_isLoading}
              admin={true}
            />
          </CardBody>
        </Card>
      </main>
    </>
  );
};

export default AdminTickets;
