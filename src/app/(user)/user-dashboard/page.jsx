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
  IconButton,
} from "@material-tailwind/react";
import useSWR from "swr";
import UserService from "@/services/user.services";
import Image from "next/image";
import UserTicketsTable from "@/components/user/user-tickets-table";
import DataTable from "@/components/data-tables/datagrid";
import useAuthStore from "@/store/authStore";
import AuthService from "@/services/auth";
import { useRouter } from "next/navigation";
import LoadingScreen from "@/components/loading/loading";

const UserDashboard = () => {
  const { removeToken } = useAuthStore();
  const router = useRouter();
  const getSelfUser = async () => {
    const response = await UserService.getSelfUser();
    return response.data;
  };

  const { data, isLoading, error, isValidating } = useSWR(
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
      {isLoading && <LoadingScreen />}
      <main className="flex min-h-screen flex-row gap-5 justify-center items-start ">
        <Card className="w-72 bg-white/85 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 drop-shadow-md mt-[9rem]">
          <CardHeader floated={true} className="-top-10 bg-transparent">
            <img
              src={data?.photo_id ? data?.photo_id : "/default-profile.jpg"}
              alt="profile-picture"
            />
          </CardHeader>
          <CardBody className="text-center py-0">
            <Typography variant="h5" className="mb-1 -mt-5 text-blue-gray-900">
              {data?.first_name + " " + data?.last_name}
            </Typography>
            <Typography className="font-medium text-blue-gray-900">
              {data?.position}
            </Typography>
            <Typography className="font-medium text-blue-gray-900">
              {data?.division}
            </Typography>
          </CardBody>
          <CardFooter className="flex justify-center gap-5 pt-2">
            <Tooltip
              content="Change Profile"
              placement="bottom"
              className="rounded-none bg-blue-600"
            >
              <IconButton
                variant="text"
                onClick={() => router.push("/user-change-profile")}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="#000000"
                  viewBox="0 0 45.532 45.532"
                  className="w-5 h-5"
                >
                  <g>
                    <path d="M22.766,0.001C10.194,0.001,0,10.193,0,22.766s10.193,22.765,22.766,22.765c12.574,0,22.766-10.192,22.766-22.765   S35.34,0.001,22.766,0.001z M22.766,6.808c4.16,0,7.531,3.372,7.531,7.53c0,4.159-3.371,7.53-7.531,7.53   c-4.158,0-7.529-3.371-7.529-7.53C15.237,10.18,18.608,6.808,22.766,6.808z M22.761,39.579c-4.149,0-7.949-1.511-10.88-4.012   c-0.714-0.609-1.126-1.502-1.126-2.439c0-4.217,3.413-7.592,7.631-7.592h8.762c4.219,0,7.619,3.375,7.619,7.592   c0,0.938-0.41,1.829-1.125,2.438C30.712,38.068,26.911,39.579,22.761,39.579z" />
                  </g>
                </svg>
              </IconButton>
            </Tooltip>
            <Tooltip
              content="Change Password"
              placement="bottom"
              className="rounded-none bg-blue-600"
            >
              <IconButton
                variant="text"
                onClick={() => router.push("/user-change-password")}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 15 15"
                  fill="none"
                  className="w-5 h-5"
                >
                  <path d="M11 11H10V10H11V11Z" fill="#000000" />
                  <path d="M8 11H9V10H8V11Z" fill="#000000" />
                  <path d="M13 11H12V10H13V11Z" fill="#000000" />
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M3 6V3.5C3 1.567 4.567 0 6.5 0C8.433 0 10 1.567 10 3.5V6H11.5C12.3284 6 13 6.67157 13 7.5V8.05001C14.1411 8.28164 15 9.29052 15 10.5C15 11.7095 14.1411 12.7184 13 12.95V13.5C13 14.3284 12.3284 15 11.5 15H1.5C0.671573 15 0 14.3284 0 13.5V7.5C0 6.67157 0.671573 6 1.5 6H3ZM4 3.5C4 2.11929 5.11929 1 6.5 1C7.88071 1 9 2.11929 9 3.5V6H4V3.5ZM8.5 9C7.67157 9 7 9.67157 7 10.5C7 11.3284 7.67157 12 8.5 12H12.5C13.3284 12 14 11.3284 14 10.5C14 9.67157 13.3284 9 12.5 9H8.5Z"
                    fill="#000000"
                  />
                </svg>
              </IconButton>
            </Tooltip>
            <Tooltip
              content="Logout"
              placement="bottom"
              className="rounded-none bg-blue-600"
            >
              <IconButton variant="text" onClick={handleLogout}>
                <svg
                  className="w-5 h-5 font-semibold"
                  viewBox="0 0 471.2 471.2"
                >
                  <g>
                    <g>
                      <path d="M227.619,444.2h-122.9c-33.4,0-60.5-27.2-60.5-60.5V87.5c0-33.4,27.2-60.5,60.5-60.5h124.9c7.5,0,13.5-6,13.5-13.5    s-6-13.5-13.5-13.5h-124.9c-48.3,0-87.5,39.3-87.5,87.5v296.2c0,48.3,39.3,87.5,87.5,87.5h122.9c7.5,0,13.5-6,13.5-13.5    S235.019,444.2,227.619,444.2z" />
                      <path d="M450.019,226.1l-85.8-85.8c-5.3-5.3-13.8-5.3-19.1,0c-5.3,5.3-5.3,13.8,0,19.1l62.8,62.8h-273.9c-7.5,0-13.5,6-13.5,13.5    s6,13.5,13.5,13.5h273.9l-62.8,62.8c-5.3,5.3-5.3,13.8,0,19.1c2.6,2.6,6.1,4,9.5,4s6.9-1.3,9.5-4l85.8-85.8    C455.319,239.9,455.319,231.3,450.019,226.1z" />
                    </g>
                  </g>
                </svg>
              </IconButton>
            </Tooltip>
          </CardFooter>
        </Card>
        <Card className="mt-[5rem] flex flex-col gap-2 justify-center min-w-[68dvw] max-w-[75dvw] p-3  items-center h-full  bg-white/85  rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 shadow-md ">
          <UserTicketsTable />
        </Card>
      </main>
    </>
  );
};

export default UserDashboard;
