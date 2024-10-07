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
  Collapse,
  Spinner,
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
import RequestTypeDatatable from "@/components/data-tables/request-type-datagrid";
import { Form, useForm } from "react-hook-form";
import filled from "@material-tailwind/react/theme/components/timeline/timelineIconColors/filled";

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

const RequestTypes = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("ALL");
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(false);
  const toggleOpen = () => setOpen((cur) => !cur);
  const {
    handleSubmit,
    register,
    setValue,
    formState: { errors },
    reset,
  } = useForm({ shouldUnregister: true });

  const getRequestTypes = async () => {
    const response = await AdminService.getRequestTypes();
    return response.data;
  };

  const {
    data: request_data,
    isLoading: request_isLoading,
    error: request_error,
    mutate,
    isValidating: request_isValidating,
  } = useSWR("requestTypes", getRequestTypes);

  const onSubmit = async (data) => {
    console.log(data);

    try {
      await AdminService.postRequestType(data);
      setSubmitStatus("success");
      mutate();
      reset();
    } catch (error) {
      console.log(error);

      setSubmitStatus(null);
    } finally {
      setTimeout(() => {
        setSubmitStatus(null);
      }, 700);
    }
  };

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
                  Request Types
                </Typography>
              </div>
            </div>

            <Button onClick={toggleOpen} className="float-end rounded-none">
              Add Request Type
            </Button>
            <Collapse open={open}>
              <Card className="my-4 mx-auto w-8/12 bg-blue-gray-500/10 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10">
                <CardBody>
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="w-full flex gap-2"
                  >
                    <Input
                      label="Request Type"
                      color="black"
                      {...register("name")}
                    />
                    <Button type="submit" className="rounded-none text-center">
                      {submitStatus === "loading" ? (
                        <Spinner className="h-4 w-4" />
                      ) : submitStatus === "success" ? (
                        "Success"
                      ) : (
                        "Submit"
                      )}
                    </Button>
                  </form>
                </CardBody>
              </Card>
            </Collapse>
          </CardHeader>
          <CardBody className="pb-0 pt-2 px-0 flex flex-col justify-end items-end w-full gap-2">
            <RequestTypeDatatable
              data={request_data}
              isLoading={request_isLoading}
            />
          </CardBody>
        </Card>
      </main>
    </>
  );
};

export default RequestTypes;
