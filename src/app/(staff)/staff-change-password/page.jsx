"use client";

import React, { useEffect, useState } from "react";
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
import { PasswordForm } from "@/components/common/password-form";

const StaffChangePassword = ({ params }) => {
  const { id } = params;

  return (
    <>
      <main className="flex min-h-screen flex-row  justify-center items-start ">
        <PasswordForm role={"STAFF"} />
      </main>
    </>
  );
};

export default StaffChangePassword;
