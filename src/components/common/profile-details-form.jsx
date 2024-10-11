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
  Alert,
  Breadcrumbs,
  Spinner,
  select,
} from "@material-tailwind/react";
import UserService from "@/services/user.services";
import useSWR from "swr";
import { useForm } from "react-hook-form";
import { Bounce, Flip, toast, ToastContainer } from "react-toastify";
import { useRouter } from "next/navigation";
import "react-toastify/dist/ReactToastify.css";
import { ArrowLongRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { OptionType, Roles } from "@/enums/roles";
import AdminService from "@/services/admin.services";
import { useSWRConfig } from "swr";

const ProfileDetailsForm = ({ role }) => {
  const { mutate } = useSWRConfig();
  const router = useRouter();
  const [showAlert, setShowAlert] = useState(null);
  const [submitStatus, setSubmitStatus] = useState(null);

  const toastSettings = {
    position: "bottom-right",
    autoClose: 1800,
    hideProgressBar: false,
    theme: "dark",
    pauseOnHover: false,
    closeOnClick: true,
    transition: Flip,
  };

  const {
    handleSubmit,
    register,
    setValue,
    formState: { errors },
    reset,
  } = useForm({ shouldUnregister: true });

  // Get the User Instance
  const getSelfUser = async () => {
    const response = await UserService.getSelfUser();
    return response.data;
  };
  const {
    data: user_detail,
    isLoading: user_detail_isLoading,
    error: user_detail_error,
    isValidating: user_detail_error_isValidating,
    mutate: user_detail_mutate,
  } = useSWR("selfUser", getSelfUser);

  useEffect(() => {
    if (!user_detail) return;
    const keys = Object.keys(user_detail);
    // Map over the keys to retrieve the corresponding values

    keys.map((key) => {
      if (
        [
          "email",
          "first_name",
          "last_name",
          "role",
          "position",
          "division",
        ].includes(key)
      ) {
        // Set the initial value of the react hook form fields.
        setValue(key, user_detail[key]);
      }
    });
  }, [user_detail]);

  const onSubmit = async (data) => {
    const params = { photo_id: data.photo_id[0] };
    data = null;
    setSubmitStatus("loading");
    let isSuccessful = false;

    try {
      await UserService.patchUserProfile(params);
      setSubmitStatus("Success");
      setShowAlert("Profile Picture Changed Succesfully!");
      mutate("selfUser");
      isSuccessful = true;
    } catch (error) {
      console.log(error?.response);
      if (error?.response?.status === 400 && error?.response?.data?.photo_id) {
        setShowAlert(error?.response?.data?.photo_id);
      }
      return;
    } finally {
      if (isSuccessful) {
        router.push(role === "STAFF" ? "/staff-dashboard" : "/user-dashboard");
      }
      setSubmitStatus(null);
      setTimeout(() => {
        setShowAlert(null);
      }, 3000);
    }
  };

  return (
    <>
      <main className="flex relative min-h-screen flex-col justify-start items-center">
        <div className="relative mt-[2.5rem]">
          <Breadcrumbs
            separator={
              <ArrowLongRightIcon
                className="h-4 w-4 text-white"
                strokeWidth={2.5}
              />
            }
            className="mb-1 drop-shadow-md bg-transparent [&>li]:cursor-none  "
          >
            <Link
              href={role === "STAFF" ? "/staff-dashboard" : "/user-dashboard"}
              className=" text-white"
            >
              Dashboard
            </Link>
            <p className="opacity-60 text-white  cursor-default">
              Edit Profile
            </p>
          </Breadcrumbs>

          <ToastContainer />
          <Card
            className={`flex flex-col gap-2 justify-center w-[min(95vw,50rem)] p-5  h-full ${
              role === "STAFF" ? "bg-blue-100/75" : "bg-white/80"
            }  rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 border shadow-md border-gray-100/20`}
          >
            <Typography
              variant="lead"
              className="drop-shadow-sm text-blue-gray-900"
            >
              Edit Profile
            </Typography>

            <div
              className={`${
                !showAlert ? "grid grid-rows-[0fr] " : "grid grid-rows-[1fr]  "
              } transition-all duration-200 ease-in mb-2`}
            >
              <div className="overflow-hidden">
                <Alert
                  color={
                    showAlert === "Profile Picture Changed Succesfully!"
                      ? "green"
                      : "red"
                  }
                  className={`rounded-none 
           `}
                  onClose={() => setShowAlert(null)}
                >
                  {showAlert}
                </Alert>
              </div>
            </div>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex gap-3 flex-col [&_label]:!text-blue-gray-900 [&_span]:!text-blue-gray-900  [&_ul_li]:!text-black [&_ul]:backdrop-blur-lg [&_ul]:backdrop-filter [&_ul]:bg-opacity-85"
            >
              <Input
                variant="standard"
                label="Email"
                placeholder=""
                color="black"
                className=""
                {...register("email")}
                readOnly
              />

              <div className="flex flex-row gap-5">
                <Input
                  variant="standard"
                  label="First Name"
                  placeholder=""
                  color="black"
                  className=""
                  required
                  {...register("first_name")}
                  readOnly
                />
                <Input
                  variant="standard"
                  label="Last Name"
                  placeholder=""
                  color="black"
                  className=""
                  required
                  {...register("last_name")}
                  readOnly
                />
              </div>
              <Input
                variant="standard"
                label="Position"
                placeholder=""
                color="black"
                className=""
                required
                {...register("position")}
                readOnly
              />
              <div>
                <label
                  className="block  mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  for="file_input"
                >
                  Profile Picture
                </label>
                <input
                  className="file:h-8 file:border rounded-sm file:shadow-sm file:border-none file:bg-blue-600 file:text-md file:text-blue-gray-900 block w-full text-sm text-blue-gray-900 border border-gray-300  cursor-pointer bg-white/10 backdrop-filter backdrop-blur-md bg-opacity-10 dark:text-gray-400 focus:outline-none"
                  aria-describedby="file_input_help"
                  id="file_input"
                  type="file"
                  {...register("photo_id")}
                  required
                />
                <p
                  class="mt-1 text-sm text-gray-500 dark:text-gray-300"
                  id="file_input_help"
                >
                  PNG, JPG (MAX: 5MB, Size: 400x400px).
                </p>
              </div>
              <div className="flex flex-row gap-2 ">
                <Button
                  type="submit"
                  color="black"
                  className="w-full rounded-none bg-green-700 flex justify-center gap-2 transition-all duration-300"
                  disabled={["loading", "success"].includes(submitStatus)}
                >
                  {submitStatus === "loading" ? (
                    <Spinner className="h-4 w-4" />
                  ) : (
                    "UPDATE"
                  )}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </main>
    </>
  );
};

export default ProfileDetailsForm;
