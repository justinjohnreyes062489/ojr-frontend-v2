"use client";

import React, { useEffect, useState } from "react";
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
import formatData from "@/utils/formatData";
import fileNameFormat from "@/utils/fileNameFormat";
import TableMenu from "@/components/common/table-menu";
import { exportToExcel } from "react-json-to-excel";
import LoadingScreen from "@/components/loading/loading";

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
  const [search, setSearch] = useState("");

  const adminGetTickets = async () => {
    const response = await AdminService.adminGetTickets(activeTab, search);
    return response.data;
  };

  const {
    data: ticket_data,
    isLoading: ticket_isLoading,
    error: ticket_error,
    isValidating: ticket_isValidating,
    mutate,
  } = useSWR("adminTickets", adminGetTickets);

  const handleInput = (e) => {
    setSearch(e.target.value);
  };

  const handleActiveTab = (e) => {
    setActiveTab(e);
  };

  const handleExport = () => {
    exportToExcel(formatData(ticket_data), fileNameFormat("tickets"));
  };

  useEffect(() => {
    mutate();
  }, [search, activeTab]);

  console.log(search, activeTab);

  return (
    <>
      <main className="flex min-h-screen flex-row gap-5 justify-center items-start -mt-6  px-3">
        <Card className=" h-full w-full min-w-[50dvw] max-w-full  bg-white/90 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10  shadow-none p-3">
          <CardHeader
            floated={false}
            shadow={false}
            className="rounded-none bg-transparent"
          >
            <div className="mb-8 flex items-center justify-between gap-8">
              <div>
                <Typography
                  variant="h5"
                  className="text-blue-gray-900 uppercase"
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
            <TableMenu
              handleActiveTab={handleActiveTab}
              activeTab={activeTab}
              handleInput={handleInput}
              handleExport={handleExport}
              isAdmin={true}
            />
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
