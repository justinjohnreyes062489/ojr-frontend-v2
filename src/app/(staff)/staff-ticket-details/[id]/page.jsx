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
import StaffService from "@/services/staff.service";
import { StaffTicketDetailsForm } from "@/components/tickets/staff-ticket-details";

const AdminTicketDetails = ({ params }) => {
  const { id } = params;
  console.log(id, "id");

  const getStaffTicketDetails = async () => {
    const response = await StaffService.getStaffTicketDetails(id);
    return response.data;
  };

  const { data, isLoading, error, mutate, isValidating } = useSWR(
    "staffTicketDetails",
    getStaffTicketDetails
  );

  return (
    <>
      <main className="flex min-h-screen flex-row  justify-center items-start ">
        <StaffTicketDetailsForm data={data} id={id} admin={true} />
      </main>
    </>
  );
};

export default AdminTicketDetails;
