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

const UserDetails = ({ id, role }) => {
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

  //  For ADMIN DETAILS
  const getDivision = async () => {
    const response = await AdminService.getDivisions();
    return response.data;
  };
  const { data, isLoading, error, mutate, isValidating } = useSWR(
    role === Roles.ADMIN ? "divisions" : null, // Conditionally call getDivision
    role === Roles.ADMIN ? getDivision : null
  );

  // Get the User Instance
  const adminGetUser = async () => {
    const response = await AdminService.adminGetUser(id);
    return response.data;
  };
  const {
    data: user_detail,
    isLoading: user_detail_isLoading,
    error: user_detail_error,
    isValidating: user_detail_error_isValidating,
    mutate: user_detail_mutate,
  } = useSWR("getUser", adminGetUser);

  const handleRoleChange = (e) => {
    console.log(e);
    setValue("role", e);
  };

  const handleDivisionChange = (e) => {
    console.log(e);
    setValue("division", e);
  };

  const onSubmit = async (data) => {
    console.log(data);
    if (!data.password && !data.confirm_password) {
      delete data.password;
      delete data.confirm_password;
    }
    if (
      data.password &&
      data.password !== undefined &&
      data.password !== data.confirm_password
    ) {
      setShowAlert("Password not Matched");
      return;
    } else {
      setShowAlert(null);
    }
    try {
      const response = await AdminService.adminEditUser(id, data);
      console.log(response);
      setSubmitStatus("success");

      toast("User Details Updated!", {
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

  const handleDelete = async () => {
    try {
      const response = await AdminService.adminDeleteUser(id);
      console.log(response);
      setSubmitStatus("success");

      toast("User Deleted Successfully!", {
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

  return (
    <>
      <main className="flex relative min-h-screen flex-col justify-start items-center">
        <div className="relative -mt-6">
          <Breadcrumbs className="mb-1  drop-shadow-sm  bg-white/90  [&>li]:cursor-none  ">
            <Link
              href={"/admin/users"}
              className="flex  items-center hover:text-blue-700 w-fit"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 mb-1 mr-0.5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
              <Typography> User Management</Typography>
            </Link>
            <Typography className="opacity-80  text-blue-gray-900  cursor-default">
              {" "}
              Edit User
            </Typography>
          </Breadcrumbs>

          <ToastContainer />
          <Card className="flex flex-col gap-2 justify-center w-[min(95vw,50rem)] p-5  h-full  bg-white/90 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 border shadow-md border-gray-100/20">
            <Typography
              variant="lead"
              className="drop-shadow-sm text-blue-gray-900"
            >
              Edit User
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
                {...register("email")}
              />

              {role === Roles.ADMIN ? (
                <>
                  {" "}
                  <Input
                    variant="standard"
                    label="Change Password"
                    placeholder=""
                    color="black"
                    className=""
                    type="password"
                    {...register("password")}
                  />
                  <Input
                    variant="standard"
                    label="Confirm Change Password"
                    placeholder=""
                    color="black"
                    className=""
                    type="password"
                    {...register("confirm_password")}
                  />
                </>
              ) : null}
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
                    value={user_detail?.role}
                    onChange={role === "ADMIN" ? handleRoleChange : null}
                    required
                  >
                    <Option value="USER">USER</Option>
                    <Option value="STAFF">STAFF</Option>
                  </Select>
                </div>
                {data ? (
                  <Select
                    color="blue-gray"
                    variant="standard"
                    size="lg"
                    value={user_detail ? user_detail.division : null}
                    label={"Division*"}
                    className="w-full"
                    onChange={handleDivisionChange}
                    required
                  >
                    {data?.map((item, index) => (
                      <Option key={index} value={item.id}>
                        {item?.division}
                      </Option>
                    ))}
                  </Select>
                ) : null}
              </div>
              <div className="flex flex-row gap-2 justify-between">
                <Button
                  className="rounded-none bg-red-700 flex justify-center gap-2 transition-all duration-300"
                  disabled={["loading", "success"].includes(submitStatus)}
                  onClick={handleDelete}
                >
                  {submitStatus === "loading" ? (
                    <Spinner className="h-4 w-4" />
                  ) : (
                    "DELETE"
                  )}
                </Button>
                <Button
                  type="submit"
                  color="black"
                  className="rounded-none bg-green-700 flex justify-center gap-2 transition-all duration-300"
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

export default UserDetails;
