"use client";

import React from "react";
import {
  Breadcrumbs,
  Card,
  Timeline,
  TimelineItem,
  TimelineConnector,
  TimelineIcon,
  Typography,
  TimelineHeader,
} from "@material-tailwind/react";
import {
  BellIcon,
  ArchiveBoxIcon,
  CurrencyDollarIcon,
} from "@heroicons/react/24/solid";
import useSWR from "swr";
import UserService from "@/services/user.services";
import { ArrowLongRightIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import { TicketDetailsForm } from "@/components/tickets/ticket-details";
import StaffService from "@/services/staff.service";
import { StaffTicketDetailsForm } from "@/components/tickets/staff-ticket-details";

const TicketDetails = ({ params }) => {
  const { id } = params;
  console.log(id);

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
        <StaffTicketDetailsForm data={data} id={id} />
      </main>
    </>
  );
};

export default TicketDetails;
