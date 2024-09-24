"use client";

import React, { startTransition } from "react";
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
import DataTable from "@/components/data-tables/datagrid";
import useAuthStore from "@/store/authStore";
import AuthService from "@/services/auth";
import { useRouter } from "next/navigation";

const UserDashboard = () => {
  const { removeToken } = useAuthStore();
  const router = useRouter();
  const getSelfUser = async () => {
    const response = await UserService.getSelfUser();
    return response.data;
  };

  const { data, isLoading, error, mutate, isValidating } = useSWR(
    "selfUser",
    getSelfUser
  );

  const handleLogout = () => {
    AuthService.logout();
    router.push("/login");
    setTimeout(() => {
      removeToken();
    }, 200);
  };

  return (
    <>
      <main className="flex min-h-screen flex-row gap-5 justify-center items-start ">
        <Card className="w-72 bg-blue-gray-500/10 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 drop-shadow-md mt-[15rem]">
          <CardHeader floated={true} className="-top-10 bg-transparent">
            <img
              src={data?.photo_id ? data?.photo_id : "/default-profile.jpg"}
              alt="profile-picture"
            />
          </CardHeader>
          <CardBody className="text-center py-0">
            <Typography variant="h5" className="mb-1 -mt-5 text-blue-gray-200">
              {data?.first_name + " " + data?.last_name}
            </Typography>
            <Typography className="font-medium text-blue-gray-200">
              {data?.position}
            </Typography>
            <Typography className="font-medium text-blue-gray-200">
              {data?.division}
            </Typography>
          </CardBody>
          <CardFooter className="flex justify-center gap-7 pt-2">
            <Button onClick={handleLogout} size="sm" className="rounded-none">
              Logout
            </Button>
          </CardFooter>
        </Card>
        <Card className="mt-[11rem] flex flex-col gap-2 justify-center max-w-[55dvw] p-3  items-center h-full  bg-blue-gray-500/10 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 shadow-md ">
          <UserTicketsTable />
        </Card>
      </main>
    </>
  );
};

export default UserDashboard;
