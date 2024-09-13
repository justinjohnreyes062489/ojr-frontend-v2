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

  console.log(data);

  return (
    <>
      <main className="flex min-h-screen flex-row  justify-center items-start ">
        <div className="mt-[10rem]">
          <Breadcrumbs
            separator={
              <ArrowLongRightIcon
                className="h-4 w-4 text-white"
                strokeWidth={2.5}
              />
            }
            className="mb-1 px-1 py-0 drop-shadow-md bg-transparent [&>li]:cursor-none  "
          >
            <Link href={"/user-dashboard"} className=" text-white">
              Dashboard
            </Link>
            <p className="opacity-60 text-white  cursor-default">
              {" "}
              Ticket #{id}
            </p>
          </Breadcrumbs>
          <Card className="p-5 min-w-[30dvw] max-w-[50dvw] flex flex-col gap-1 bg-blue-gray-500/10 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 drop-shadow-md ">
            <Typography
              variant="h2"
              className="text-blue-gray-100 drop-shadow-md mb-2"
            >
              Ticket #{id}
            </Typography>
            <Typography
              variant="leading"
              className="text-blue-gray-100 drop-shadow-md"
            >
              Request Type: {data?.request_type}
            </Typography>
            <Typography
              variant="leading"
              className="text-blue-gray-100 drop-shadow-md"
            >
              Request SubType: {data?.request_subtype}
            </Typography>
            <Typography
              variant="leading"
              className="text-blue-gray-100 drop-shadow-md"
            >
              Status: {data?.status}
            </Typography>
            <Typography
              variant="leading"
              className="text-blue-gray-100 drop-shadow-md"
            >
              <span className="font-semibold">Assigned To:</span>{" "}
              {data?.assigned_to || "N/A"}
            </Typography>
            <Typography
              variant="leading"
              className="text-blue-gray-100 drop-shadow-md"
            >
              Postfile:{" "}
              {data ? (
                data.postfile ? (
                  <Link href={data?.postfile} target="__blank">
                    Click Here To View
                  </Link>
                ) : (
                  "N/A"
                )
              ) : null}
            </Typography>
            <Typography
              variant="leading"
              className="text-blue-gray-100 drop-shadow-md"
            >
              Description: {data?.subtype_description || "N/A"}
            </Typography>
            <div>
              <Typography
                variant="leading"
                className="text-blue-gray-100 drop-shadow-md"
              >
                Ticket History:
              </Typography>
              <div className="w-full">
                <Timeline>
                  {data?.ticket_logs_data.map((log, index) => {
                    const isLastItem =
                      index === data?.ticket_logs_data.length - 1; // Check if it's the last item

                    return (
                      <TimelineItem
                        className={`${!isLastItem ? "h-24" : "h-20"} `}
                        key={index}
                      >
                        {!isLastItem ? (
                          <TimelineConnector className="!w-[78px]" />
                        ) : null}
                        <TimelineHeader className="relative rounded-xl border border-blue-gray-50 bg-white py-3 pl-4 pr-8 shadow-lg shadow-blue-gray-900/5">
                          <TimelineIcon
                            className="p-0 bg-transparent"
                            variant="ghost"
                          >
                            <Typography
                              variant="small"
                              className="font-semibold"
                            >
                              {index + 1}
                            </Typography>
                          </TimelineIcon>
                          <div className="flex flex-col">
                            <Typography
                              variant="medium"
                              className="font-semibold"
                              color="blue-gray"
                            >
                              {log.description}
                            </Typography>
                            <Typography
                              variant="small"
                              color="gray"
                              className="font-normal"
                            >
                              {log.date_created}
                            </Typography>
                          </div>
                        </TimelineHeader>
                      </TimelineItem>
                    );
                  })}
                </Timeline>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </>
  );
};

export default TicketDetails;
