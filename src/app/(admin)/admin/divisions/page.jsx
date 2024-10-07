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
import AdminService from "@/services/admin.services";
import { useRouter } from "next/navigation";
import { Form, useForm } from "react-hook-form";
import DivisionDatatable from "@/components/data-tables/division-datagrid";

const Division = () => {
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

  const getDivisions = async () => {
    const response = await AdminService.getDivisions();
    return response.data;
  };

  const {
    data: division_data,
    isLoading: division_isLoading,
    error: division_error,
    mutate,
    isValidating: division_isValidating,
  } = useSWR("divisions", getDivisions);

  const onSubmit = async (data) => {
    console.log(data);

    try {
      await AdminService.postDivision(data);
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
                  Divisions
                </Typography>
              </div>
            </div>

            <Button onClick={toggleOpen} className="float-end rounded-none">
              Add Division
            </Button>
            <Collapse open={open}>
              <Card className="my-4 mx-auto w-8/12 bg-blue-gray-500/10 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10">
                <CardBody>
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="w-full flex gap-2"
                  >
                    <Input
                      label="Add Division"
                      color="black"
                      {...register("division")}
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
            <DivisionDatatable
              data={division_data}
              isLoading={division_isLoading}
            />
          </CardBody>
        </Card>
      </main>
    </>
  );
};

export default Division;
