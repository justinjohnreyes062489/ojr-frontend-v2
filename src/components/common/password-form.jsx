import AuthService from "@/services/auth";
import { ArrowLongRightIcon } from "@heroicons/react/24/solid";
import {
  Alert,
  Breadcrumbs,
  Button,
  Card,
  Input,
  Rating,
  Spinner,
  Typography,
} from "@material-tailwind/react";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import useSWR, { useSWRConfig } from "swr";

export const PasswordForm = ({ role }) => {
  const { mutate } = useSWRConfig();
  const [submitStatus, setSubmitStatus] = useState(null);
  const [showAlert, setShowAlert] = useState(null);
  const {
    handleSubmit,
    register,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm({ shouldUnregister: true });

  const onSubmit = async (data) => {
    const params = data;

    delete data.confirm_password;
    setSubmitStatus("loading");

    try {
      const response = await AuthService.changePassword(params);
      setSubmitStatus("success");
      setShowAlert("Password changed successfully");
      setTimeout(() => {
        reset();
        setSubmitStatus(null);
      }, 1500);
    } catch (error) {
      setSubmitStatus(null);
      console.log(error);
      if (
        error?.response?.status === 401 &&
        error?.response?.statusText === "Unauthorized"
      ) {
        setShowAlert("unauthorized");
      } else if (
        error?.response?.status === 400 &&
        error?.response?.data?.old_password === "Old password is not correct."
      ) {
        setShowAlert("Old password is not correct.");
      } else {
        setShowAlert("Unexpected Error, Contact Web Administrator");
      }
    } finally {
      setTimeout(() => {
        setShowAlert(null);
      }, 5000);
    }
  };

  return (
    <div className="mt-[3rem]">
      <Breadcrumbs
        separator={
          <ArrowLongRightIcon
            className="h-4 w-4 text-white"
            strokeWidth={2.5}
          />
        }
        className="mb-1 px-1 py-0 drop-shadow-md bg-transparent [&>li]:cursor-none  "
      >
        <Link
          href={role === "STAFF" ? "/staff-dashboard" : "/user-dashboard"}
          className=" text-white"
        >
          Dashboard
        </Link>
        <p className="opacity-60 text-white  cursor-default">
          {" "}
          Change Password
        </p>
      </Breadcrumbs>
      <Card
        className={`p-5 min-w-[30dvw] max-w-[50dvw]  ${
          role === "STAFF" ? "bg-blue-100/75" : "bg-white/80"
        }  rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 drop-shadow-md `}
      >
        <Typography variant="h5" className="text-blue-gray-900">
          Change Password
        </Typography>

        <div
          className={`${
            !showAlert ? "grid grid-rows-[0fr] " : "grid grid-rows-[1fr]  "
          } transition-all duration-200 ease-in mb-2 mt-2`}
        >
          <div className="overflow-hidden">
            <Alert
              color={
                showAlert === "Password changed successfully" ? "green" : "red"
              }
              className={`rounded-none 
           `}
              onClose={() => setShowAlert(null)}
            >
              {showAlert}
            </Alert>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-3">
          <div className="flex flex-col gap-4">
            <div class="relative w-full min-w-[200px] h-10">
              <input
                class="peer w-full h-full bg-transparent text-blue-gray-900 font-sans font-normal outline outline-0 focus:outline-0 disabled:bg-blue-gray-50 disabled:border-0 transition-all placeholder-shown:border placeholder-shown:border-blue-gray-900 placeholder-shown:border-t-blue-gray-900 border focus:border-2 border-t-transparent focus:border-t-transparent text-sm px-3 py-2.5 rounded-[7px] border-blue-gray-900 focus:border-blue-gray-900"
                placeholder=" "
                {...register("old_password", { required: true })}
                type="password"
                required
              />
              <label class="flex w-full h-full select-none pointer-events-none absolute left-0 font-normal !overflow-visible truncate peer-placeholder-shown:text-blue-gray-900 leading-tight peer-focus:leading-tight peer-disabled:text-transparent peer-disabled:peer-placeholder-shown:text-blue-gray-900 transition-all -top-1.5 peer-placeholder-shown:text-sm text-[11px] peer-focus:text-[11px] before:content[' '] before:block before:box-border before:w-2.5 before:h-1.5 before:mt-[6.5px] before:mr-1 peer-placeholder-shown:before:border-transparent before:rounded-tl-md before:border-t peer-focus:before:border-t-2 before:border-l peer-focus:before:border-l-2 before:pointer-events-none before:transition-all peer-disabled:before:border-transparent after:content[' '] after:block after:flex-grow after:box-border after:w-2.5 after:h-1.5 after:mt-[6.5px] after:ml-1 peer-placeholder-shown:after:border-transparent after:rounded-tr-md after:border-t peer-focus:after:border-t-2 after:border-r peer-focus:after:border-r-2 after:pointer-events-none after:transition-all peer-disabled:after:border-transparent peer-placeholder-shown:leading-[3.75] text-gray-900 peer-focus:text-blue-gray-900 before:border-blue-gray-900 peer-focus:before:!border-blue-gray-900 after:border-blue-gray-900 peer-focus:after:!border-blue-gray-900">
                Old Password
              </label>
            </div>

            <div class="relative w-full min-w-[200px] h-10">
              <input
                class="peer w-full h-full bg-transparent text-blue-gray-900 font-sans font-normal outline outline-0 focus:outline-0 disabled:bg-blue-gray-50 disabled:border-0 transition-all placeholder-shown:border placeholder-shown:border-blue-gray-900 placeholder-shown:border-t-blue-gray-900 border focus:border-2 border-t-transparent focus:border-t-transparent text-sm px-3 py-2.5 rounded-[7px] border-blue-gray-900 focus:border-blue-gray-900"
                placeholder=" "
                {...register("new_password", { required: true })}
                type="password"
                required
              />
              <label class="flex w-full h-full select-none pointer-events-none absolute left-0 font-normal !overflow-visible truncate peer-placeholder-shown:text-blue-gray-900 leading-tight peer-focus:leading-tight peer-disabled:text-transparent peer-disabled:peer-placeholder-shown:text-blue-gray-900 transition-all -top-1.5 peer-placeholder-shown:text-sm text-[11px] peer-focus:text-[11px] before:content[' '] before:block before:box-border before:w-2.5 before:h-1.5 before:mt-[6.5px] before:mr-1 peer-placeholder-shown:before:border-transparent before:rounded-tl-md before:border-t peer-focus:before:border-t-2 before:border-l peer-focus:before:border-l-2 before:pointer-events-none before:transition-all peer-disabled:before:border-transparent after:content[' '] after:block after:flex-grow after:box-border after:w-2.5 after:h-1.5 after:mt-[6.5px] after:ml-1 peer-placeholder-shown:after:border-transparent after:rounded-tr-md after:border-t peer-focus:after:border-t-2 after:border-r peer-focus:after:border-r-2 after:pointer-events-none after:transition-all peer-disabled:after:border-transparent peer-placeholder-shown:leading-[3.75] text-gray-900 peer-focus:text-blue-gray-900 before:border-blue-gray-900 peer-focus:before:!border-blue-gray-900 after:border-blue-gray-900 peer-focus:after:!border-blue-gray-900">
                New Password
              </label>
            </div>

            <div class="relative w-full min-w-[200px] h-10">
              <input
                class="peer w-full h-full bg-transparent text-blue-gray-900 font-sans font-normal outline outline-0 focus:outline-0 disabled:bg-blue-gray-50 disabled:border-0 transition-all placeholder-shown:border placeholder-shown:border-blue-gray-900 placeholder-shown:border-t-blue-gray-900 border focus:border-2 border-t-transparent focus:border-t-transparent text-sm px-3 py-2.5 rounded-[7px] border-blue-gray-900 focus:border-blue-gray-900"
                placeholder=" "
                {...register("confirm_password", {
                  required: true,
                  validate: (value) =>
                    value === watch("new_password") ||
                    "Passwords do not match.",
                })}
                type="password"
                required
              />
              <label class="flex w-full h-full select-none pointer-events-none absolute left-0 font-normal !overflow-visible truncate peer-placeholder-shown:text-blue-gray-900 leading-tight peer-focus:leading-tight peer-disabled:text-transparent peer-disabled:peer-placeholder-shown:text-blue-gray-900 transition-all -top-1.5 peer-placeholder-shown:text-sm text-[11px] peer-focus:text-[11px] before:content[' '] before:block before:box-border before:w-2.5 before:h-1.5 before:mt-[6.5px] before:mr-1 peer-placeholder-shown:before:border-transparent before:rounded-tl-md before:border-t peer-focus:before:border-t-2 before:border-l peer-focus:before:border-l-2 before:pointer-events-none before:transition-all peer-disabled:before:border-transparent after:content[' '] after:block after:flex-grow after:box-border after:w-2.5 after:h-1.5 after:mt-[6.5px] after:ml-1 peer-placeholder-shown:after:border-transparent after:rounded-tr-md after:border-t peer-focus:after:border-t-2 after:border-r peer-focus:after:border-r-2 after:pointer-events-none after:transition-all peer-disabled:after:border-transparent peer-placeholder-shown:leading-[3.75] text-gray-900 peer-focus:text-blue-gray-900 before:border-blue-gray-900 peer-focus:before:!border-blue-gray-900 after:border-blue-gray-900 peer-focus:after:!border-blue-gray-900">
                Confirm Password
              </label>
            </div>
            {errors.confirm_password ? (
              <p className="relative text-sm -mt-3 mb-0 text-red-600 px-1">
                Password Do Not Match!
              </p>
            ) : null}
            <Button
              type="submit"
              className="rounded-none flex justify-center max-h-11"
              color="green"
              disabled={submitStatus === "loading"}
            >
              {submitStatus === "loading" ? (
                <Spinner className="h-[1.32rem] w-[1.32rem " />
              ) : submitStatus === "success" ? (
                <Typography variant="small">Success</Typography>
              ) : (
                <Typography variant="small">Submit</Typography>
              )}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};
