"use client";

import React from "react";

import useSWR from "swr";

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
