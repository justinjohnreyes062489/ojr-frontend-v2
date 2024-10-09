"use client";

import React, { useEffect, useState } from "react";
import moment from "moment";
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
  Alert,
} from "@material-tailwind/react";
import useSWR from "swr";
import AdminService from "@/services/admin.services";
import { useRouter } from "next/navigation";
import { Form, useForm } from "react-hook-form";
import DivisionDatatable from "@/components/data-tables/division-datagrid";
import HolidaysDatatable from "@/components/data-tables/holidays-datagrid";
import DatePicker, { CalendarContainer } from "react-datepicker";

const Division = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("ALL");
  const [search, setSearch] = useState("");
  const [year, setYear] = useState(moment().format("YYYY"));
  const [open, setOpen] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(false);
  const [error, setError] = useState(null);
  const toggleOpen = () => setOpen((cur) => !cur);
  const {
    handleSubmit,
    register,
    setValue,
    formState: { errors },
    reset,
  } = useForm({ shouldUnregister: true });

  const getHolidays = async () => {
    const response = await AdminService.getHolidays(year);
    return response.data;
  };

  const {
    data: holidays_data,
    isLoading: holidays_isLoading,
    error: holidays_error,
    mutate,
    isValidating: division_isValidating,
  } = useSWR("holidays", getHolidays);

  const onSubmit = async (data) => {
    console.log(data);

    try {
      await AdminService.postHolidays(data);
      setSubmitStatus("success");
      mutate();
      reset();
      setTimeout(() => {
        toggleOpen();
      }, 1000);
    } catch (error) {
      const err = error?.response?.data?.date;
      console.log(err[0]);
      if (error?.response?.data?.date) {
        setError(err[0]);
      }

      setSubmitStatus(null);
    } finally {
      setTimeout(() => {
        setSubmitStatus(null);
        setError(null);
      }, 1500);
    }
  };

  const handleYearChange = (date) => {
    const year = moment(date).format("YYYY");
    setYear(year);
  };

  useEffect(() => {
    mutate();
  }, [year]);

  const MyContainer = ({ className, children }) => {
    return (
      <div
        style={{
          padding: "12px",
          position: "relative",
          right: "20px",
          background: "#216ba5",
          color: "#fff",
          zIndex: 9999,
        }}
      >
        <CalendarContainer className={className}>
          <div className="flex flex-col gap-1 justify-center items-center min-w-40">
            {children}
          </div>
        </CalendarContainer>
      </div>
    );
  };

  return (
    <>
      <main className="flex min-h-screen flex-row gap-5 justify-center items-start -mt-6 px-10 ">
        <Card className=" h-full w-full min-w-[50dvw] max-w-full  bg-white/80 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10  shadow-none p-3">
          <CardHeader
            floated={false}
            shadow={false}
            className="rounded-none bg-transparent z-50"
          >
            <div className="mb-5 flex items-center justify-between gap-8">
              <div>
                <Typography
                  variant="h5"
                  className="text-blue-gray-900 uppercase"
                >
                  Holidays
                </Typography>
              </div>
            </div>

            <Button onClick={toggleOpen} className="float-end rounded-none">
              Add Holiday
            </Button>
            <Collapse open={open}>
              <Card className="my-4 mx-auto w-8/12 bg-blue-gray-500/10 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10">
                <CardBody>
                  {error && (
                    <Alert color="red" className="rounded-none mb-5">
                      {error}
                    </Alert>
                  )}

                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="w-full flex gap-3 "
                  >
                    <div className="min-w-36">
                      <Input
                        label="Add Holiday"
                        color="black"
                        type="date"
                        {...register("date")}
                      />
                    </div>
                    <div className="flex-1">
                      <Input
                        label="Add Description"
                        color="black"
                        {...register("description")}
                      />
                    </div>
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
          <div className="flex my-2 justify-end z-[9999]">
            <DatePicker
              selected={year}
              onChange={handleYearChange}
              showYearPicker
              dateFormat="yyyy"
              className="p-2 border w-[10rem] rounded "
              calendarContainer={MyContainer}
            />
          </div>
          <CardBody className="relative h-full pb-0 pt-2 px-0 flex flex-col justify-end items-end w-full gap-5 z-0">
            <HolidaysDatatable
              data={holidays_data}
              isLoading={holidays_isLoading}
            />
          </CardBody>
        </Card>
      </main>
    </>
  );
};

export default Division;
