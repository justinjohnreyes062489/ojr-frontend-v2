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
  Breadcrumbs,
  Spinner,
} from "@material-tailwind/react";
import useSWR from "swr";
import UserService from "@/services/user.services";
import Image from "next/image";
import UserTicketsTable from "@/components/user/user-tickets-table";
import DataTable from "@/components/data-tables/datagrid";
import { TicketIcon } from "@heroicons/react/24/outline";
import {
  ArrowLongRightIcon,
  MagnifyingGlassCircleIcon,
} from "@heroicons/react/24/solid";
import AdminService from "@/services/admin.services";
import UserDataTable from "@/components/data-tables/user-datagrid";
import { useRouter } from "next/navigation";
import RequestTypeDatatable from "@/components/data-tables/request-type-datagrid";
import { Form, useForm } from "react-hook-form";
import filled from "@material-tailwind/react/theme/components/timeline/timelineIconColors/filled";
import RequestSubTypeDatatable from "@/components/data-tables/request-subtype-datagrid";
import { useParams } from "next/navigation";
import Link from "next/link";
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

const RequestSubTypes = ({ params }) => {
  const { id } = params;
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

  const getRequestSubTypes = async () => {
    const response = await AdminService.getRequestSubTypes(id);
    return response.data;
  };

  const {
    data: request_data,
    isLoading: request_isLoading,
    error: request_error,
    isValidating: request_isValidating,
    mutate,
  } = useSWR("requestSubTypes", getRequestSubTypes);

  const onSubmit = async (data) => {
    data.request_type = parseInt(id);
    console.log(data);
    try {
      await AdminService.postRequestSubType(data);
      setSubmitStatus("success");
      mutate();
      reset();
      setTimeout(() => {
        toggleOpen();
      }, 1000);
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
        <div className=" h-full w-full min-w-[50dvw] max-w-full   rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10  shadow-none p-3">
          <Breadcrumbs
            separator={
              <ArrowLongRightIcon
                className="h-4 w-4 text-white"
                strokeWidth={2.5}
              />
            }
            className="mb-1 px-1 py-0 drop-shadow-md bg-transparent [&>li]:cursor-none  "
          >
            <Link href={"/admin/request-types"} className=" text-white">
              Request Types
            </Link>
            <p className="opacity-60 text-white  cursor-default">
              {request_data?.name}
            </p>
          </Breadcrumbs>
          <Card className=" h-full w-full  bg-white/80 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10  shadow-none p-3">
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
                    {request_data?.name}
                  </Typography>
                </div>
              </div>

              <Button onClick={toggleOpen} className="float-end rounded-none">
                Add Subtype
              </Button>
              <Collapse open={open}>
                <Card className="my-4 mx-auto w-8/12 bg-blue-gray-500/10 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10">
                  <CardBody>
                    <form
                      onSubmit={handleSubmit(onSubmit)}
                      className="w-full flex gap-2"
                    >
                      <Input
                        label={`Add SubType for ${request_data?.name}`}
                        color="black"
                        {...register("name")}
                      />
                      <Button type="submit" className="rounded-none">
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
              <RequestSubTypeDatatable
                data={request_data?.request_subtype}
                isLoading={request_isLoading}
              />
            </CardBody>
          </Card>
        </div>
      </main>
    </>
  );
};

export default RequestSubTypes;
