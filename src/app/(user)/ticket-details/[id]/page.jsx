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
import { TicketDetailsForm } from "@/components/tickets/user-ticket-details";

const TicketDetails = ({ params }) => {
  const { id } = params;
  console.log(id);

  const getTicketDetails = async () => {
    const response = await UserService.ticketDetails(id);
    return response.data;
  };

  const { data, isLoading, error, mutate, isValidating } = useSWR(
    "ticketDetails",
    getTicketDetails
  );

  return (
    <>
      <main className="flex min-h-screen flex-row  justify-center items-start ">
        <TicketDetailsForm data={data} id={id} />
      </main>
    </>
  );
};

export default TicketDetails;
