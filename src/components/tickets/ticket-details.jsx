import { ArrowLongRightIcon } from "@heroicons/react/24/solid";
import {
  Breadcrumbs,
  Card,
  Timeline,
  TimelineConnector,
  TimelineHeader,
  TimelineIcon,
  TimelineItem,
  Typography,
} from "@material-tailwind/react";

import Link from "next/link";
import React from "react";

export const TicketDetailsForm = ({ id, data, admin = false }) => {
  return (
    <div className="mt-[5rem]">
      <Breadcrumbs
        separator={
          <ArrowLongRightIcon
            className="h-4 w-4 text-white"
            strokeWidth={2.5}
          />
        }
        className="mb-1 px-1 py-0 drop-shadow-md bg-transparent [&>li]:cursor-none  "
      >
        <Link
          href={admin ? "/admin/tickets" : "/user-dashboard"}
          className=" text-white"
        >
          Dashboard
        </Link>
        <p className="opacity-60 text-white  cursor-default"> Ticket #{id}</p>
      </Breadcrumbs>
      <Card className="p-5 min-w-[30dvw] max-w-[50dvw] flex flex-col gap-1 bg-blue-gray-500/10 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 drop-shadow-md ">
        <Typography
          variant="h2"
          className="text-blue-gray-100 drop-shadow-md mb-2"
        >
          Ticket #{id}
        </Typography>

        <div class="grid grid-cols-[15rem__1fr]  gap-4  bg-transparent">
          <Typography
            variant="leading"
            className="text-blue-gray-100 max-w-28 drop-shadow-md"
          >
            Request Type:
          </Typography>

          <Typography
            variant="leading"
            className="text-blue-gray-100 drop-shadow-md"
          >
            {data?.request_type}
          </Typography>
        </div>
        <div class="grid grid-cols-[15rem__1fr]  gap-4  bg-transparent">
          <Typography
            variant="leading"
            className="text-blue-gray-100 drop-shadow-md"
          >
            Request SubType:
          </Typography>

          <Typography
            variant="leading"
            className="text-blue-gray-100 drop-shadow-md"
          >
            {data?.request_subtype}
          </Typography>
        </div>

        <div class="mb-2 grid grid-cols-[15rem__1fr]  gap-4  bg-transparent text-wrap break-all">
          <Typography
            variant="leading"
            className="text-blue-gray-100 drop-shadow-md"
          >
            Description:
          </Typography>
          <Typography
            variant="leading"
            className="text-blue-gray-100 drop-shadow-md"
          >
            {data?.subtype_description || "N/A"}
          </Typography>
        </div>
        <div class="grid grid-cols-[15rem__1fr]  gap-4  bg-transparent">
          <Typography
            variant="leading"
            className="text-blue-gray-100 drop-shadow-md"
          >
            Postfile:{" "}
          </Typography>
          <Typography
            variant="leading"
            className="text-blue-gray-100 drop-shadow-md"
          >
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
        </div>
        <div class="grid grid-cols-[15rem__1fr]  gap-4 items-center bg-transparent">
          <Typography
            variant="leading"
            className="text-blue-gray-100 drop-shadow-md"
          >
            Status:
          </Typography>

          <Typography
            variant="leading"
            className="text-blue-gray-100 drop-shadow-md"
          >
            {data?.status}
          </Typography>
        </div>
        <div class="mb-2 grid grid-cols-[15rem__1fr]  gap-4  bg-transparent">
          <Typography
            variant="leading"
            className="text-blue-gray-100 drop-shadow-md"
          >
            Remarks:
          </Typography>
          <Typography
            variant="leading"
            className="text-blue-gray-100 drop-shadow-md break-all text-wrap"
          >
            {data?.remarks || "N/A"}
          </Typography>
        </div>
        <div>
          <Typography
            variant="leading"
            className="text-blue-gray-100 drop-shadow-md"
          >
            Ticket History:
          </Typography>
          <div className="w-full">
            <Timeline className="rounded-none">
              {data?.ticket_logs_data?.map((log, index) => {
                const isLastItem = index === data?.ticket_logs_data.length - 1; // Check if it's the last item

                return (
                  <TimelineItem
                    className={`${!isLastItem ? "h-24" : "h-20"} rounded-none`}
                    key={index}
                  >
                    {!isLastItem ? (
                      <TimelineConnector className="!w-[78px]" />
                    ) : null}
                    <TimelineHeader className="rounded-none relative  border border-blue-gray-50 bg-white py-3 pl-4 pr-8 shadow-lg shadow-blue-gray-900/5">
                      <TimelineIcon
                        className="p-0 bg-transparent"
                        variant="ghost"
                      >
                        <Typography variant="small" className="font-semibold">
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
  );
};
