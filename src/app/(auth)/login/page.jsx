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
} from "@material-tailwind/react";
import { useForm } from "react-hook-form";
import AuthService from "@/services/auth";
import { useRouter } from "next/navigation";
import useAuthStore from "@/store/authStore";

import { Flip, ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Roles } from "@/enums/roles";

const Login = () => {
  const [submitStatus, setSubmitStatus] = useState(false);
  const { token, decodedToken, getDecodedToken, setToken, removeToken } =
    useAuthStore();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const toastSettings = {
    position: "bottom-right",
    autoClose: 1500,
    hideProgressBar: false,
    theme: "light",
    pauseOnHover: false,
    closeOnClick: true,
    transition: Flip,
  };

  const onSubmit = async (params) => {
    const id = toast.loading("Loading!", toastSettings);
    setSubmitStatus(true);
    try {
      await AuthService.login(params);
      toast.update(id, {
        render: "Login Success!",
        type: "success",
        isLoading: false,
        ...toastSettings,
        onClose: () => {
          if (getDecodedToken().role === Roles.USER) {
            router.push("/user-dashboard");
          } else if (getDecodedToken().role === Roles.ADMIN) {
            router.push("/admin/tickets");
          } else if (getDecodedToken().role === Roles.STAFF) {
            router.push("/staff-dashboard");
          } else {
            router.push("/login");
          }
        },
      });
    } catch (error) {
      console.log(error);
      if (
        error?.response?.status === 401 &&
        error?.response?.statusText === "Unauthorized"
      ) {
        toast.update(id, {
          render: "Unauthorized !",
          type: "error",
          isLoading: false,
          ...toastSettings,
          onClose: () => {
            setSubmitStatus(false);
            console.log("Toast closed!");

            // Perform actions here after the toast closes
          },
        });
        console.log("aww");
      } else {
        setSubmitStatus(false);
      }
    }
    // Perform any further actions with the combined data
  };

  return (
    <>
      <main className="flex min-h-screen flex-col justify-center items-center p-24 bg-[url('/helpdesk1.png')] bg-cover">
        <ToastContainer />
        <Card
          className="min-w-[27rem] h-full  bg-white/90 rounded-md bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-70 border shadow-md border-gray-100/20
"
        >
          <CardBody className="flex flex-col gap-3">
            <Typography className="font-sans text-3xl font-semibold text-blue-gray-900 antialiased uppercase">
              {" "}
              Login
            </Typography>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="flex flex-col gap-6">
                <div class="relative h-11 w-full min-w-[200px]">
                  <input
                    placeholder=""
                    {...register("email", { required: true })}
                    class="peer h-full w-full border-b border-blue-gray-900 bg-transparent pt-4 pb-1.5 font-sans text-sm font-normal text-blue-gray-900 outline outline-0 transition-all placeholder-shown:border-blue-gray-900 focus:border-gray-900 focus:outline-0 disabled:border-0 disabled:bg-blue-gray-50 placeholder:opacity-0 focus:placeholder:opacity-100"
                  />
                  <label class="after:content[''] pointer-events-none absolute left-0  -top-1.5 flex h-full w-full select-none !overflow-visible truncate text-[11px] font-normal leading-tight text-blue-gray-800 transition-all after:absolute after:-bottom-1.5 after:block after:w-full after:scale-x-0 after:border-b-2 after:border-blue-gray-800 after:transition-transform after:duration-300 peer-placeholder-shown:text-sm peer-placeholder-shown:leading-[4.25] peer-placeholder-shown:text-blue-gray-800 peer-focus:text-[13px] peer-focus:leading-tight peer-focus:text-blue-gray-900 peer-focus:after:scale-x-100 peer-focus:after:border-blue-gray-900 peer-disabled:text-transparent peer-disabled:peer-placeholder-shown:text-blue-gray-500">
                    Email
                  </label>
                </div>

                <div class="relative h-11 w-full min-w-[200px]">
                  <input
                    placeholder=""
                    type="password"
                    {...register("password", { required: true })}
                    class="peer h-full w-full border-b border-blue-gray-900 bg-transparent pt-4 pb-1.5 font-sans text-sm font-normal text-blue-gray-900 outline outline-0 transition-all placeholder-shown:border-blue-gray-900 focus:border-gray-900 focus:outline-0 disabled:border-0 disabled:bg-blue-gray-50 placeholder:opacity-0 focus:placeholder:opacity-100"
                  />
                  <label class="after:content[''] pointer-events-none absolute left-0  -top-1.5 flex h-full w-full select-none !overflow-visible truncate text-[11px] font-normal leading-tight text-blue-gray-800 transition-all after:absolute after:-bottom-1.5 after:block after:w-full after:scale-x-0 after:border-b-2 after:border-blue-gray-800 after:transition-transform after:duration-300 peer-placeholder-shown:text-sm peer-placeholder-shown:leading-[4.25] peer-placeholder-shown:text-blue-gray-800 peer-focus:text-[13px] peer-focus:leading-tight peer-focus:text-blue-gray-900 peer-focus:after:scale-x-100 peer-focus:after:border-blue-gray-900 peer-disabled:text-transparent peer-disabled:peer-placeholder-shown:text-blue-gray-500">
                    Password
                  </label>
                </div>
                <Button
                  type="submit"
                  className={`rounded-none   ${
                    submitStatus
                      ? "bg-blue-gray-400 !opacity-40 pointer-events-none "
                      : "bg-blue-700 "
                  }`}
                  fullWidth
                  disabled={submitStatus}
                >
                  Sign In
                </Button>
              </div>
            </form>
            {/* <div className="-ml-2.5">
          <Checkbox label="Remember Me" />
        </div> */}
          </CardBody>
        </Card>
      </main>
    </>
  );
};

export default Login;
