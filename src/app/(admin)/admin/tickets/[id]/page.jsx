"use client";

import React from "react";

import useSWR from "swr";
import UserService from "@/services/user.services";
import { ArrowLongRightIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import AdminService from "@/services/admin.services";
import {
  TicketDetails,
  TicketDetailsForm,
} from "@/components/tickets/ticket-details";
import { AdminTicketDetailsForm } from "@/components/tickets/admin-ticket-details";
import { Roles } from "@/enums/roles";

const AdminTicketDetails = ({ params }) => {
  const { id } = params;
  console.log(id, "id");

  const getAdminTicketDetails = async () => {
    const response = await AdminService.adminTicketDetails(id);
    return response.data;
  };

  const { data, isLoading, error, mutate, isValidating } = useSWR(
    "adminTicketDetails",
    getAdminTicketDetails
  );

  const adminGetUsers = async () => {
    const userType = Roles.STAFF;
    const response = await AdminService.adminGetUsers(userType);

    return response.data;
  };

  const {
    data: staff_data,
    isLoading: user_isLoading,
    error: user_error,
    isValidating: user_isValidating,
  } = useSWR("adminUsers", adminGetUsers);

  console.log(staff_data, "staffdata");

  return (
    <>
      <main className="flex min-h-screen flex-row  justify-center items-start ">
        <AdminTicketDetailsForm
          data={data}
          id={id}
          admin={true}
          staff_data={staff_data}
        />
      </main>
    </>
  );
};

export default AdminTicketDetails;
