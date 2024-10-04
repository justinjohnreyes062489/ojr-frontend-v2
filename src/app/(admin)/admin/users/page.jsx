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
import UserDataTable from "@/components/data-tables/user-datagrid";
import { useRouter } from "next/navigation";

const TABS = [
  {
    label: "ALL",
    value: "ALL",
  },
  {
    label: "USER",
    value: "USER",
  },
  {
    label: "STAFF",
    value: "STAFF",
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

const AdminUsers = () => {
  const [activeTab, setActiveTab] = useState("ALL");
  const [search, setSearch] = useState("");
  const router = useRouter();

  const getAdminUsers = async () => {
    const response = await AdminService.adminGetUsers(activeTab, search);
    return response.data;
  };

  const {
    data: users_data,
    isLoading: users_isLoading,
    error: users_error,
    mutate,
    isValidating: users_isValidating,
  } = useSWR("adminUsers", getAdminUsers);

  useEffect(() => {
    mutate();
  }, [activeTab, search, mutate]);

  console.log(activeTab, search);
  return (
    <>
      <main className="flex min-h-screen flex-row gap-5 justify-center items-start -mt-6 px-10 ">
        <Card className=" h-full w-full min-w-[50dvw] max-w-full  bg-white/80 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10  shadow-none p-3">
          <CardHeader
            floated={false}
            shadow={false}
            className="rounded-none bg-transparent"
          >
            <div className="mb-5 flex items-center justify-between gap-8">
              <div>
                <Typography
                  variant="h5"
                  className="text-blue-gray-900 uppercase"
                >
                  User Management
                </Typography>
              </div>
            </div>
            <div className="flex flex-col justify-end items-end gap-3 ">
              <Button
                className="rounded-none bg-green-700"
                onClick={() => router.push("/admin/users/add")}
              >
                Add User
              </Button>
              <div className="flex flex-row justify-between w-full">
                <Tabs
                  className="w-full md:w-max [&_ul]:!bg-transparent  [&_li]:!text-blue-gray-900"
                  value={activeTab}
                >
                  <TabsHeader
                    indicatorProps={{
                      className:
                        "bg-transparent border-b-2 border-blue-800 shadow-none rounded-none",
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
                      <MagnifyingGlassCircleIcon className="h-5 w-5 text-blue-gray-900" />
                    }
                    onChange={(e) => setSearch(e.target.value)}
                    color="black"
                  />
                </div>
              </div>
            </div>
          </CardHeader>
          <CardBody className="pb-0 pt-2 px-0 flex flex-col justify-end items-end w-full gap-2">
            <UserDataTable data={users_data} isLoading={users_isLoading} />
          </CardBody>
        </Card>
      </main>
    </>
  );
};

export default AdminUsers;
