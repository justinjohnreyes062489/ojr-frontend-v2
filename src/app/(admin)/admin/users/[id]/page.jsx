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
import { OptionType, Roles } from "@/enums/roles";
import AdminService from "@/services/admin.services";
import UserDetails from "@/components/user/user-details";

const AdminUserDetails = ({ params }) => {
  const { id } = params;
  console.log(id, "id");
  return (
    <>
      <UserDetails id={id} role={Roles.ADMIN} />
    </>
  );
};

export default AdminUserDetails;
