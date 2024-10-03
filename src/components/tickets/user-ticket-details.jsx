import { ArrowLongRightIcon } from "@heroicons/react/24/solid";
import {
  Breadcrumbs,
  Card,
  Rating,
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

export const TicketDetailsForm = ({ id, admin = false }) => {
  const router = useRouter();
  const { mutate } = useSWRConfig();
  const [rated, setRated] = useState(null);
  const [data, setData] = useState(null);

  const getTicketDetails = async () => {
    const response = await UserService.ticketDetails(id);
    setData(response.data);
  };

  const handleRate = async (e) => {
    console.log(id, e);
    const params = { rate: e };
    try {
      await UserService.patchTicketRate(id, params);
      router.push("/user-dashboard");
      getTicketDetails();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getTicketDetails();
  }, []);

  console.log(data?.rate);

  return (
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
        <Link
          href={admin ? "/admin/tickets" : "/user-dashboard"}
          className=" text-white"
        >
          Dashboard
        </Link>
        <p className="opacity-60 text-white  cursor-default"> Ticket #{id}</p>
      </Breadcrumbs>
      <Card className="p-5 min-w-[30dvw] max-w-[50dvw] flex flex-col gap-1 bg-white/45 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 drop-shadow-md ">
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
              <Typography className="text-blue-gray-900">N/A</Typography>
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
            className="text-amber-900 drop-shadow-md font-semibold"
          >
            {data?.status}
          </Typography>
        </div>
        {!data?.status === StatusType.NEW ? (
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
                Remarks:
              </Typography>
              <Typography
                variant="leading"
                className="text-blue-gray-900 drop-shadow-md break-all text-wrap"
              >
                {data?.remarks || "N/A"}
              </Typography>
            </div>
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
              <Rating
                value={data?.rate}
                onChange={handleRate}
                readonly={data?.rate !== null}
              />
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
