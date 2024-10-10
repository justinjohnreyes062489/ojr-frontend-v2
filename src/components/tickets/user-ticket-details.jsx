import { ArrowLongRightIcon } from "@heroicons/react/24/solid";
import {
  Breadcrumbs,
  Card,
  Rating,
  Spinner,
  Timeline,
  TimelineConnector,
  TimelineHeader,
  TimelineIcon,
  TimelineItem,
  Typography,
} from "@material-tailwind/react";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import TicketHistory from "./ticket-history";
import { StatusType } from "@/enums/roles";
import AdminService from "@/services/admin.services";
import UserService from "@/services/user.services";
import useSWR, { useSWRConfig } from "swr";
import { useRouter } from "next/navigation";
import Moment from "react-moment";
import { CheckIcon } from "@heroicons/react/24/outline";

export const TicketDetailsForm = ({ id, admin = false }) => {
  const router = useRouter();
  const { mutate } = useSWRConfig();
  const [rated, setRated] = useState(null);
  const [data, setData] = useState(null);
  const [rloadStatus, setRloadStatus] = useState(null);

  const getTicketDetails = async () => {
    const response = await UserService.ticketDetails(id);
    setData(response.data);
  };

  const handleRate = async (e) => {
    setRloadStatus("loading");
    console.log(id, e);
    const params = { rate: e };
    try {
      await UserService.patchTicketRate(id, params);
      getTicketDetails();
      setRloadStatus("success");
      setTimeout(() => {
        router.push("/user-dashboard");
      }, 1000);
    } catch (error) {
      console.log(error);
    } finally {
      setTimeout(() => {
        setRloadStatus(null);
      }, 1500);
    }
  };

  useEffect(() => {
    getTicketDetails();
  }, []);

  console.log(data?.rate);

  return (
    <div className="mt-[2rem]">
      <Breadcrumbs className="mb-1  drop-shadow-sm  bg-white/80 [&>li]:cursor-none  ">
        <Link
          href={admin ? "/admin/tickets" : "/user-dashboard"}
          className="flex  items-center justify-center hover:text-blue-700 w-fit"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 mr-1  mb-0.5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
          </svg>
          <Typography className=" ">Dashboard</Typography>
        </Link>

        <Typography className="opacity-60  text-blue-gray-900  cursor-default">
          {" "}
          Ticket #{id}
        </Typography>
      </Breadcrumbs>
      <Card className="p-5 min-w-[30dvw] max-w-[50dvw] flex flex-col gap-1 bg-white/80 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 drop-shadow-md ">
        <Typography
          variant="h2"
          className="text-blue-gray-900 drop-shadow-md mb-2"
        >
          Ticket #{id}
        </Typography>

        <div class="grid grid-cols-[15rem__1fr]  gap-4  bg-transparent">
          <Typography
            variant="leading"
            className="text-blue-gray-900 max-w-28 drop-shadow-md"
          >
            Request Type:
          </Typography>

          <Typography
            variant="leading"
            className="text-blue-gray-900 drop-shadow-md"
          >
            {data?.request_type}
          </Typography>
        </div>
        <div class="grid grid-cols-[15rem__1fr]  gap-4  bg-transparent">
          <Typography
            variant="leading"
            className="text-blue-gray-900 drop-shadow-md"
          >
            Request SubType:
          </Typography>

          <Typography
            variant="leading"
            className="text-blue-gray-900 drop-shadow-md"
          >
            {data?.request_subtype}
          </Typography>
        </div>

        <div class="mb-2 grid grid-cols-[15rem__1fr]  gap-4  bg-transparent text-wrap break-all">
          <Typography
            variant="leading"
            className="text-blue-gray-900 drop-shadow-md"
          >
            Description:
          </Typography>
          <Typography
            variant="leading"
            className="text-blue-gray-900 drop-shadow-md"
          >
            {data?.subtype_description || "N/A"}
          </Typography>
        </div>
        <div class="grid grid-cols-[15rem__1fr]  gap-4  bg-transparent">
          <Typography
            variant="leading"
            className="text-blue-gray-900 drop-shadow-md"
          >
            Postfile:{" "}
          </Typography>

          <div>
            {data?.post_files && data?.post_files.length > 0 ? (
              data?.post_files.map((file, index) => (
                <Typography
                  key={index}
                  variant="leading"
                  className="text-blue-gray-900 drop-shadow-md"
                >
                  <Link
                    key={index}
                    href={file?.post_file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-800 underline"
                  >
                    Attachment File # {index + 1}
                  </Link>
                </Typography>
              ))
            ) : (
              <Typography>N/A</Typography>
            )}
          </div>
        </div>
        <div class="grid grid-cols-[15rem__1fr]  gap-4 items-center bg-transparent">
          <Typography
            variant="leading"
            className="text-blue-gray-900 drop-shadow-md"
          >
            Status:
          </Typography>

          <Typography
            variant="leading"
            className={`${
              data?.status === StatusType.NEW
                ? "text-amber-900"
                : data?.status === StatusType.CANCELLED
                ? "text-red-900"
                : data?.status === StatusType.INPROGRESS
                ? "text-blue-900"
                : data?.status === StatusType.COMPLETED
                ? "text-green-900"
                : null
            } drop-shadow-md font-semibold`}
          >
            {data?.status === StatusType.INPROGRESS
              ? "IN PROGRESS"
              : data?.status}
          </Typography>
        </div>
        {data?.status !== StatusType.NEW ? (
          <>
            {" "}
            <div class="grid grid-cols-[15rem__1fr]  gap-4 items-center  bg-transparent">
              <Typography
                variant="leading"
                className="text-blue-gray-900 drop-shadow-md"
              >
                Difficulty:
              </Typography>

              <Typography
                variant="leading"
                className="text-blue-gray-900 drop-shadow-md"
              >
                {data?.difficulty || "N/A"}
              </Typography>
            </div>
            <div class=" grid grid-cols-[15rem__1fr]  gap-4  bg-transparent">
              <Typography
                variant="leading"
                className="text-blue-gray-900 drop-shadow-md"
              >
                Assigned to:
              </Typography>
              <Typography
                variant="leading"
                className="!text-blue-gray-900 drop-shadow-md break-all text-wrap"
              >
                {data?.assigned_to_info?.first_name}{" "}
                {data?.assigned_to_info?.last_name}
              </Typography>
            </div>
            {data?.status === StatusType.COMPLETED ? (
              <div class=" grid grid-cols-[15rem__1fr]  gap-4  bg-transparent">
                <Typography
                  variant="leading"
                  className="text-blue-gray-900 drop-shadow-md"
                >
                  Remarks:
                </Typography>
                <Typography
                  variant="leading"
                  className="!text-blue-gray-900 drop-shadow-md break-all text-wrap"
                >
                  {data?.remarks || "N/A"}
                </Typography>
              </div>
            ) : null}
          </>
        ) : null}

        <div class=" grid grid-cols-[15rem__1fr]  gap-4  bg-transparent">
          <Typography
            variant="leading"
            className="text-blue-gray-900 drop-shadow-md"
          >
            Deadline:
          </Typography>
          <Typography
            variant="leading"
            className="!text-blue-gray-900 drop-shadow-md break-all text-wrap"
          >
            {data?.date_deadline ? (
              <Moment
                format="D MMM YYYY, h:mm A"
                date={data?.date_deadline}
              ></Moment>
            ) : (
              "N/A"
            )}
          </Typography>
        </div>
        {data?.status === "COMPLETED" ? (
          <div class="mb-2 grid grid-cols-[15rem__1fr]  gap-4  bg-transparent">
            <Typography
              variant="leading"
              className="text-blue-gray-900 drop-shadow-md"
            >
              Rate:
            </Typography>
            {data ? (
              <div className="flex gap-3 items-center">
                <Rating
                  value={data?.rate}
                  onChange={handleRate}
                  readonly={data?.rate !== null}
                  ratedColor="blue"
                />

                {rloadStatus ? (
                  rloadStatus === "loading" ? (
                    <Spinner className="h-4 w-4" color="blue" />
                  ) : rloadStatus === "success" ? (
                    <CheckIcon className="h-4 w-4" />
                  ) : null
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}

        <div>
          <Typography
            variant="leading"
            className="text-blue-gray-900 drop-shadow-md"
          >
            Ticket History:
          </Typography>

          {/* TICKET HISTORY COMPONENT */}
          <TicketHistory data={data} />
        </div>
      </Card>
    </div>
  );
};
