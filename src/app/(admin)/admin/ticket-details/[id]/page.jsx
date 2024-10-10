"use client";

import React, { useEffect, useState } from "react";

import useSWR from "swr";
import UserService from "@/services/user.services";
import { ArrowLongRightIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import AdminService from "@/services/admin.services";
import { AdminTicketDetailsForm } from "@/components/tickets/admin-ticket-details";
import { Roles } from "@/enums/roles";

const AdminTicketDetails = ({ params }) => {
  const { id } = params;
  console.log(id, "id");
  const [staffData, setStaffData] = useState(null);

  const getAdminTicketDetails = async () => {
    const response = await AdminService.adminTicketDetails(id);
    return response.data;
  };

  const { data, isLoading, error, mutate, isValidating } = useSWR(
    "adminTicketDetails",
    getAdminTicketDetails
  );

  useEffect(() => {
    const adminGetUsers = async () => {
      const userType = Roles.STAFF;
      const response = await AdminService.adminGetUsers(userType);
      setStaffData(response.data);
    };
    adminGetUsers();
  }, []);

  return (
    <>
      <main className="flex min-h-screen flex-row  justify-center items-start -mt-6">
        {data && (
          <AdminTicketDetailsForm
            data={data}
            id={id}
            admin={true}
            staff_data={staffData}
          />
        )}
      </main>
    </>
  );
};

export default AdminTicketDetails;
