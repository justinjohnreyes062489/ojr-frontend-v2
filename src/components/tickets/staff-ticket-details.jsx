import { SubmitStatus } from "@/enums/general";
import AdminService from "@/services/admin.services";
import { ArrowLongRightIcon } from "@heroicons/react/24/solid";
import {
  Alert,
  Breadcrumbs,
  Button,
  Card,
  Option,
  Rating,
  Select,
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
import { useForm } from "react-hook-form";
import SubmitButton from "../widgets/buttons";
import { useRouter } from "next/navigation";
import StaffService from "@/services/staff.service";
import TicketHistory from "./ticket-history";
import Moment from "react-moment";

export const StaffTicketDetailsForm = ({ id, admin = false }) => {
  const router = useRouter();
  const { register, handleSubmit, setValue, reset } = useForm();
  const [showAlert, setShowAlert] = useState(null);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [data, setData] = useState([]);

  const getStaffTicketDetails = async () => {
    const response = await StaffService.getStaffTicketDetails(id);
    setData(response.data);
  };

  useEffect(() => {
    getStaffTicketDetails();
  }, []);

  const onSubmit = async (formData) => {
    setSubmitStatus("LOADING");
    const hasRequiredProps = formData.hasOwnProperty("remarks");

    if (!hasRequiredProps) {
      setShowAlert("Check Required Fields!");
      setSubmitStatus(null);
      return;
    }
    try {
      const response = await StaffService.patchStaffTicket(id, formData);
      setSubmitStatus("SUCCESS");
      setTimeout(() => {
        setSubmitStatus(null);
        setShowAlert(null);
        router.push("/staff-dashboard");
      }, 1200);

      return response.data;
    } catch (error) {
      setSubmitStatus(null);
      if (error?.response?.status === 406) {
        setShowAlert("Already assigned to the user!");
      } else {
        setShowAlert("Unexpected Error");
      }
      console.log(error?.response?.status);
    }
  };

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
        <Link href={"/staff-dashboard"} className=" text-white">
          Dashboard
        </Link>
        <p className="opacity-60 text-white  cursor-default"> Ticket #{id}</p>
      </Breadcrumbs>
      <Card className="p-5 min-w-[35dvw] max-w-[50dvw] flex flex-col gap-2 bg-blue-500/20 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 drop-shadow-md ">
        <Typography
          variant="h2"
          className="text-blue-gray-100 drop-shadow-md mb-2"
        >
          Ticket #{id}
        </Typography>
        <div
          className={`${
            !showAlert ? "grid grid-rows-[0fr] " : "grid grid-rows-[1fr]  "
          } transition-all duration-200 ease-in mb-2`}
        >
          <div className="overflow-hidden">
            <Alert
              color="red"
              className={`rounded-none 
           `}
              onClose={() => setShowAlert(null)}
            >
              {showAlert}
            </Alert>
          </div>
        </div>
        <div class="grid grid-cols-[15rem__1fr]  gap-4  bg-transparent">
          <Typography
            variant="leading"
            className="text-blue-gray-100 max-w-28 drop-shadow-md"
          >
            Requester:
          </Typography>

          <Typography
            variant="leading"
            className="text-blue-gray-100 drop-shadow-md"
          >
            {data?.user?.first_name} {data?.user?.last_name}
          </Typography>
        </div>

        <div class="grid grid-cols-[15rem__1fr]  gap-4  bg-transparent">
          <Typography
            variant="leading"
            className="text-blue-gray-100 max-w-28 drop-shadow-md"
          >
            Division:
          </Typography>

          <Typography
            variant="leading"
            className="text-blue-gray-100 drop-shadow-md"
          >
            {data?.user?.division}
          </Typography>
        </div>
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

        <div class="mb-2 grid grid-cols-[15rem__1fr]  gap-4  bg-transparent">
          <Typography
            variant="leading"
            className="text-blue-gray-100 drop-shadow-md"
          >
            Description:
          </Typography>
          <Typography
            variant="leading"
            className="text-blue-gray-100 drop-shadow-md  break-all text-wrap"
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
          <div>
            {data?.post_files && data?.post_files.length > 0 ? (
              data?.post_files.map((file, index) => (
                <Typography
                  variant="leading"
                  className="text-blue-gray-100 drop-shadow-md"
                >
                  <Link
                    key={index}
                    href={file?.post_file}
                    target="_blank"
                    rel="noopener noreferrer"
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
        <div class="grid grid-cols-[15rem__1fr]  gap-4 items-center  bg-transparent">
          <Typography
            variant="leading"
            className="text-blue-gray-100 drop-shadow-md"
          >
            Difficulty:
          </Typography>

          <Typography
            variant="leading"
            className="text-blue-gray-100 drop-shadow-md"
          >
            {data?.difficulty || "N/A"}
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

        {data?.status === "ONGOING" ? (
          <form
            className="w-full flex flex-col gap-3"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div class="grid grid-cols-[15rem__1fr]  gap-4 items-center bg-transparent">
              <Typography
                variant="leading"
                className="text-blue-gray-100 drop-shadow-md"
              >
                Remarks:
              </Typography>

              {/* REMARKS */}

              <div class="w-full">
                <div class="relative w-full min-w-[200px]">
                  <textarea
                    class="peer h-full min-h-[100px] w-full resize-none rounded-none border border-blue-gray-200 border-t-transparent bg-transparent px-3 py-2.5 font-sans text-sm font-normal text-blue-gray-200 outline outline-0 transition-all placeholder-shown:border placeholder-shown:border-blue-gray-200 placeholder-shown:border-t-blue-gray-200 focus:border-2 focus:border-blue-gray-200 focus:border-t-transparent focus:outline-0 disabled:resize-none disabled:border-0 disabled:bg-blue-gray-50"
                    placeholder=" "
                    {...register("remarks")}
                    required
                  ></textarea>
                  <label class="before:content[' '] after:content[' '] pointer-events-none absolute left-0 -top-1.5 flex h-full w-full select-none text-[11px] font-normal leading-tight text-blue-gray-200 transition-all before:pointer-events-none before:mt-[6.5px] before:mr-1 before:box-border before:block before:h-1.5 before:w-2.5 before:rounded-tl-none before:border-t before:border-l before:border-blue-gray-200 before:transition-all after:pointer-events-none after:mt-[6.5px] after:ml-1 after:box-border after:block after:h-1.5 after:w-2.5 after:flex-grow after:rounded-tr-none after:border-t after:border-r after:border-blue-gray-200 after:transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:leading-[3.75] peer-placeholder-shown:text-blue-gray-500 peer-placeholder-shown:before:border-transparent peer-placeholder-shown:after:border-transparent peer-focus:text-[11px] peer-focus:leading-tight peer-focus:text-blue-gray-100 peer-focus:before:border-t-2 peer-focus:before:border-l-2 peer-focus:before:border-blue-gray-200 peer-focus:after:border-t-2 peer-focus:after:border-r-2 peer-focus:after:border-blue-gray-200 peer-disabled:text-transparent peer-disabled:before:border-transparent peer-disabled:after:border-transparent peer-disabled:peer-placeholder-shown:text-blue-gray-200">
                    Remarks
                  </label>
                </div>
              </div>
            </div>

            {/* <div class="grid grid-cols-[15rem__1fr]  gap-4 items-center  bg-transparent">
            <Typography
              variant="leading"
              className="text-blue-gray-100 drop-shadow-md"
            >
              Assigned to:
            </Typography>

            <Typography
              variant="leading"
              className="text-blue-gray-100 drop-shadow-md"
            >
              {data?.assigned_to}
            </Typography>
          </div> */}
            <div class="grid grid-cols-[15rem__1fr]  gap-4  bg-transparent">
              <Typography
                variant="leading"
                className="text-blue-gray-100 max-w-34 drop-shadow-md"
              >
                Deadline:
              </Typography>

              <Typography
                variant="leading"
                className="text-blue-gray-100 drop-shadow-md"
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

            <SubmitButton
              buttonText={"Resolve"}
              submitStatus={submitStatus}
              className={"bg-green-500 text-sm"}
              successText={"Ticket Resolved!"}
            />
          </form>
        ) : (
          <>
            {" "}
            <div class="grid grid-cols-[15rem__1fr]  gap-4 items-center bg-transparent">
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
                {data?.remarks || "No Remarks Yet"}
              </Typography>
            </div>
          </>
        )}
        <div class="grid grid-cols-[15rem__1fr]  gap-4 items-center bg-transparent">
          <Typography
            variant="leading"
            className="text-blue-gray-100 drop-shadow-md"
          >
            Deadline:
          </Typography>

          <Typography
            variant="leading"
            className="text-blue-gray-100 drop-shadow-md break-all text-wrap"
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

        <div class="grid grid-cols-[15rem__1fr]  gap-4  bg-transparent">
          <Typography
            variant="leading"
            className="text-blue-gray-100 max-w-34 drop-shadow-md"
          >
            Rate:
          </Typography>

          <Rating value={data?.rate} readonly className="pointer-events-none" />
        </div>
        <div>
          <Typography
            variant="leading"
            className="text-blue-gray-100 drop-shadow-md"
          >
            Ticket History:
          </Typography>
          <TicketHistory data={data} />
        </div>
      </Card>
    </div>
  );
};
