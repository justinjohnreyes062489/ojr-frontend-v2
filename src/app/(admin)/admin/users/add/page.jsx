"use client";

import React, { useState } from "react";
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
import { OptionType } from "@/enums/roles";
import AdminService from "@/services/admin.services";

const AddUser = () => {
  const router = useRouter();
  const [selectedType, setSelectedType] = useState(null);
  const [subtypes, setSubtypes] = useState([]);
  const [showAlert, setShowAlert] = useState(null);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [otherField, setOtherField] = useState(false);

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

  const getDivision = async () => {
    const response = await AdminService.getDivisions();
    return response.data;
  };

  const { data, isLoading, error, mutate, isValidating } = useSWR(
    "divisions",
    getDivision
  );

  const onSubmit = async (data) => {
    console.log(data);
    const hasRequiredProps =
      data.hasOwnProperty("division") && data.hasOwnProperty("role");

    const validation = data.password !== data.confirm_password;

    if (!hasRequiredProps) {
      setShowAlert("Please select division and role.");
      return;
    } else if (validation) {
      setShowAlert("Passwords do not match.");
      return;
    } else {
      setShowAlert(null);
      delete data.confirm_password;
      setSubmitStatus("loading");
    }

    try {
      const response = await AdminService.adminPostUsers(data);
      console.log(response);
      setSubmitStatus("success");
      setShowAlert(null);
      toast("User Added!", {
        type: "success",
        isLoading: false,
        ...toastSettings,
        onClose: () => {
          console.log("Toast closed!");
          router.push("/admin/users");
        },
      });
    } catch (error) {
      console.log(error);

      setSubmitStatus(null);
    }
  };

  const handleRoleChange = (e) => {
    console.log(e);
    setValue("role", e);
  };

  const handleDivisionChange = (e) => {
    console.log(e);
    setValue("division", e);
  };

  console.log(data);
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
            className="mb-1 px-1 py-0 drop-shadow-md bg-transparent [&>li]:cursor-none  "
          >
            <Link href={"/admin/users"} className=" text-white">
              User Management
            </Link>
            <p className="opacity-60 text-white  cursor-default">Add User</p>
          </Breadcrumbs>

          <ToastContainer />
          <Card className="flex flex-col gap-2 justify-center w-[min(95vw,50rem)] p-5  h-full  bg-white/90 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 border shadow-md border-gray-100/20">
            <Typography
              variant="lead"
              className="drop-shadow-sm text-blue-gray-900"
            >
              Add User
            </Typography>

            <div
              className={`${
                !showAlert ? "grid grid-rows-[0fr] " : "grid grid-rows-[1fr]  "
              } transition-all duration-200 ease-in mb-2`}
            >
              <div className="overflow-hidden">
                <Alert
                  color="red"
                  className={`rounded-none 
           `}
                  onClose={() => setShowAlert(false)}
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
                required
                {...register("email")}
              />

              <Input
                variant="standard"
                label="Password"
                placeholder=""
                color="black"
                className=""
                type="password"
                required
                {...register("password")}
              />
              <Input
                variant="standard"
                label="Confirm Password"
                placeholder=""
                color="black"
                className=""
                type="password"
                required
                {...register("confirm_password")}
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
                />
                <Input
                  variant="standard"
                  label="Last Name"
                  placeholder=""
                  color="black"
                  className=""
                  required
                  {...register("last_name")}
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
              />
              <div className="flex flex-row gap-5 ">
                <div className=" min-w-[15rem]">
                  <Select
                    color="blue-gray"
                    variant="standard"
                    size="lg"
                    label={"Role*"}
                    className=""
                    // value={}
                    onChange={handleRoleChange}
                    required
                  >
                    <Option value="USER">USER</Option>
                    <Option value="STAFF">STAFF</Option>
                  </Select>
                </div>
                <Select
                  color="blue-gray"
                  variant="standard"
                  size="lg"
                  label={"Division*"}
                  className="w-full"
                  onChange={handleDivisionChange}
                  required
                >
                  {data ? (
                    data?.map((item, index) => (
                      <Option key={index} value={item?.id}>
                        {item?.division}
                      </Option>
                    ))
                  ) : (
                    <Option></Option>
                  )}
                </Select>
              </div>

              <Button
                type="submit"
                color="black"
                className="rounded-none bg-black flex justify-center gap-2 transition-all duration-300"
                disabled={["loading", "success"].includes(submitStatus)}
              >
                {submitStatus === "loading" ? (
                  <Spinner className="h-4 w-4" />
                ) : (
                  "Submit"
                )}
              </Button>
            </form>
          </Card>
        </div>
      </main>
    </>
  );
};

export default AddUser;
