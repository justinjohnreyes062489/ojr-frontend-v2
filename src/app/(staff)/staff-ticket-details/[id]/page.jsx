"use client";

import React from "react";

import useSWR from "swr";

import StaffService from "@/services/staff.service";
import { StaffTicketDetailsForm } from "@/components/tickets/staff-ticket-details";

const AdminTicketDetails = ({ params }) => {
  const { id } = params;
  return (
    <>
      <main className="flex min-h-screen flex-row  justify-center items-start ">
        <StaffTicketDetailsForm id={id} admin={true} />
      </main>
    </>
  );
};

export default AdminTicketDetails;
