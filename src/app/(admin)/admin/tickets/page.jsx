"use client";

import React from "react";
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
} from "@material-tailwind/react";
import useSWR from "swr";
import UserService from "@/services/user.services";
import Image from "next/image";
import UserTicketsTable from "@/components/user/user-tickets-table";
import DataTable from "@/components/user-tables/datagrid";

const AdminTickets = () => {
  const getSelfUser = async () => {
    const response = await UserService.getSelfUser();
    return response.data;
  };

  const { data, isLoading, error, mutate, isValidating } = useSWR(
    "selfUser",
    getSelfUser
  );

  console.log(data);

  return (
    <>
      <main className="flex min-h-screen flex-row gap-5 justify-center items-start ">
        <Card className="w-72 bg-blue-gray-500/10 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 drop-shadow-md mt-[15rem]">
          dsajkdjsakldjsalkjdlk
        </Card>
      </main>
    </>
  );
};

export default AdminTickets;
