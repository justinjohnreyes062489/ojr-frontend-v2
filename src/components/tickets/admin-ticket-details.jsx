import { SubmitStatus } from "@/enums/general";
import AdminService from "@/services/admin.services";
import { ArrowLongRightIcon } from "@heroicons/react/24/solid";
import {
  Alert,
  Breadcrumbs,
  Button,
  Card,
  CardBody,
  Collapse,
  Input,
  Option,
  Rating,
  Select,
  Textarea,
  Typography,
} from "@material-tailwind/react";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import SubmitButton from "../widgets/buttons";
import { useRouter } from "next/navigation";
import TicketHistory from "./ticket-history";
import Moment from "react-moment";
import { Roles, StatusType } from "@/enums/roles";

export const AdminTicketDetailsForm = ({
  id,
  data,
  admin = false,
  staff_data,
}) => {
  const router = useRouter();
  const { register, handleSubmit, setValue, reset } = useForm();
  const [showAlert, setShowAlert] = useState(null);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [submitCancelStatus, setSubmitCancelStatus] = useState(null);
  const [open, setOpen] = useState(false);

  const handleChangeStaff = (e) => {
    console.log(e);
    setValue("assigned_to", e);
  };

  const handleChangeDifficulty = (e) => {
    console.log(e);
    setValue("difficulty", e);
  };

  const onCancelSubmit = async (formData) => {
    setSubmitCancelStatus("LOADING");
    console.log(formData);
    const hasRequiredProps =
      formData.hasOwnProperty("cancel_reason") &&
      formData.cancel_reason !== null;

    if (!hasRequiredProps) {
      setShowAlert("Check Required Fields!");
      setSubmitCancelStatus(null);
      return;
    }
    try {
      const response = await AdminService.cancelAdminTicket(id, formData);
      setSubmitCancelStatus("SUCCESS");
      setTimeout(() => {
        setSubmitCancelStatus(null);
        setShowAlert(null);
        router.push("/admin/tickets");
      }, 1000);

      return response.data;
    } catch (error) {
      setSubmitCancelStatus(null);
      console.log(error?.response?.status);
    }
  };

  const onSubmit = async (formData) => {
    setSubmitStatus("LOADING");
    console.log(formData);
    const hasRequiredProps =
      formData.hasOwnProperty("assigned_to") &&
      formData.hasOwnProperty("difficulty") &&
      formData.assigned_to !== null &&
      formData.assigned_to !== undefined;
    if (!hasRequiredProps) {
      setShowAlert("Check Required Fields!");
      setSubmitStatus(null);
      return;
    }
    try {
      const response = await AdminService.patchAdminTicket(id, formData);
      setSubmitStatus("SUCCESS");
      setTimeout(() => {
        setSubmitStatus(null);
        setShowAlert(null);
        router.push("/admin/tickets");
      }, 1200);

      return response.data;
    } catch (error) {
      setSubmitStatus(null);
      if (error?.response?.status === 406) {
        setShowAlert("Already assigned to the user!");
      } else {
        setShowAlert("Unexpected Error ! Please contact web administrator.");
      }
      console.log(error?.response?.status);
    }
  };

  useEffect(() => {
    if (data) {
      setValue("assigned_to", data?.assigned_to);
      setValue("difficulty", data?.difficulty);
    }

    // Cleanup function to reset the field on unmount
    return () => {
      reset(); // Reset or clear the value on unmount
    };
  }, [data, setValue]);

  return (
    <div>
      <Breadcrumbs className="mb-1  drop-shadow-sm  bg-white/90  [&>li]:cursor-none  ">
        <Link
          href={admin ? "/admin/tickets" : "/user-dashboard"}
          className="flex  items-center hover:text-blue-700 w-fit"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 mb-0.5 mr-1"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
          </svg>
          <Typography className=" ">Tickets</Typography>
        </Link>
        <Typography className="opacity-60  text-blue-gray-900  cursor-default">
          {" "}
          Ticket #{id}
        </Typography>
      </Breadcrumbs>

      <Card className="p-5 min-w-[37dvw] max-w-[50dvw] flex flex-col gap-2 bg-white/80 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 drop-shadow-md ">
        <Typography
          variant="h2"
          className="text-blue-gray-900 drop-shadow-md mb-2"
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
            className="text-blue-gray-900 max-w-28 drop-shadow-md"
          >
            Requester:
          </Typography>

          <Typography
            variant="leading"
            className="text-blue-gray-900 drop-shadow-md"
          >
            {data?.user?.first_name} {data?.user?.last_name}
          </Typography>
        </div>

        <div class="grid grid-cols-[15rem__1fr]  gap-4  bg-transparent">
          <Typography
            variant="leading"
            className="text-blue-gray-900 max-w-28 drop-shadow-md"
          >
            Division:
          </Typography>

          <Typography
            variant="leading"
            className="text-blue-gray-900 drop-shadow-md"
          >
            {data?.user?.division}
          </Typography>
        </div>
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

        <div class="mb-2 grid grid-cols-[15rem__1fr]  gap-4  bg-transparent">
          <Typography
            variant="leading"
            className="text-blue-gray-900 drop-shadow-md"
          >
            Description:
          </Typography>
          <Typography
            variant="leading"
            className="!text-blue-gray-900 drop-shadow-md  break-all text-wrap"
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
        <div class="grid grid-cols-[15rem__1fr]  gap-4  bg-transparent">
          <Typography
            variant="leading"
            className="text-blue-gray-900 max-w-34 drop-shadow-md"
          >
            Deadline:
          </Typography>

          <Typography
            variant="leading"
            className="text-blue-gray-900 drop-shadow-md"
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

        {data?.status === StatusType.CANCELLED ? (
          <div class="grid grid-cols-[15rem__1fr]  gap-4 items-center bg-transparent">
            <Typography
              variant="leading"
              className="text-blue-gray-900 drop-shadow-md"
            >
              Cancellation Reason:
            </Typography>

            <Typography
              variant="leading"
              className={` drop-shadow-md text-blue-gray-900 `}
            >
              {data?.cancel_reason}
            </Typography>
          </div>
        ) : null}

        {data?.status === StatusType.NEW ||
        data?.status === StatusType.INPROGRESS ? (
          <>
            <form
              className="w-full flex flex-col gap-3 mt-2"
              onSubmit={handleSubmit(onSubmit)}
            >
              <div class="grid grid-cols-[15rem__1fr]  gap-4 items-center  bg-transparent">
                <Typography
                  variant="leading"
                  className="text-blue-gray-900 drop-shadow-md"
                >
                  Difficulty:
                </Typography>

                <div
                  className={`min-w-fit w-full  ${
                    data?.difficulty ? "opacity-50 pointer-events-none" : null
                  } [&_label]:!text-blue-gray-900 [&_label::before]:!rounded-none [&_label::after]:!rounded-none [&_span]:!text-blue-gray-900  [&_ul_li]:!text-black [&_ul_li]:rounded-none [&_ul]:backdrop-blur-lg [&_ul]:rounded-none [&_ul]:backdrop-filter [&_ul]:bg-opacity-85`}
                >
                  <Select
                    value={data?.difficulty}
                    color="black"
                    size="md"
                    label="Select Difficulty"
                    required
                    className="!rounded-none  "
                    onChange={handleChangeDifficulty}
                  >
                    <Option value={"SIMPLE"}>SIMPLE</Option>
                    <Option value={"COMPLEX"}>COMPLEX</Option>
                  </Select>
                </div>
              </div>

              <div class="grid grid-cols-[15rem__1fr]  gap-4 items-center  bg-transparent">
                <Typography
                  variant="leading"
                  className="text-blue-gray-900 drop-shadow-md"
                >
                  Assigned to:
                </Typography>

                <div className="min-w-fit w-full  [&_label]:!text-blue-gray-900 [&_label::before]:!rounded-none [&_label::after]:!rounded-none [&_span]:!text-blue-gray-900  [&_ul_li]:!text-black [&_ul_li]:rounded-none [&_ul]:backdrop-blur-lg [&_ul]:rounded-none [&_ul]:backdrop-filter [&_ul]:bg-opacity-85">
                  {staff_data && (
                    <Select
                      value={data?.assigned_to_info?.id}
                      color="black"
                      size="md"
                      label="Select Staff"
                      required
                      className="!rounded-none "
                      onChange={handleChangeStaff}
                    >
                      {staff_data?.map((item, index) => (
                        <Option key={index} value={item.id}>
                          <Typography variant="small">
                            {item?.first_name} {item?.last_name}
                          </Typography>
                        </Option>
                      ))}
                    </Select>
                  )}
                </div>
              </div>

              <div className="flex gap-2 justify-end">
                {data?.status === StatusType.NEW ? (
                  <Button
                    className="rounded-none"
                    onClick={() => setOpen((cur) => !cur)}
                  >
                    Cancel Request
                  </Button>
                ) : null}

                <SubmitButton
                  buttonText={"Assign Request"}
                  submitStatus={submitStatus}
                  className={"bg-green-500"}
                  successText={"Staff assignment successful!"}
                />
              </div>
            </form>
            {data?.status === StatusType.NEW ? (
              <div
                className={`${
                  !open ? "grid grid-rows-[0fr] " : "grid grid-rows-[1fr]  "
                } transition-all duration-200 ease-in overflow-hidden`}
              >
                <div className="overflow-hidden">
                  <form
                    className="mt-2"
                    onSubmit={handleSubmit(onCancelSubmit)}
                  >
                    <Textarea
                      {...register("cancel_reason")}
                      label="Enter Reason for Cancellation"
                      required
                    />
                    <SubmitButton
                      buttonText={"Submit"}
                      submitStatus={submitCancelStatus}
                      className={"bg-black float-right"}
                      successText={"Success!"}
                    />
                  </form>
                </div>
              </div>
            ) : null}
          </>
        ) : data?.status !== StatusType.CANCELLED ? (
          <>
            <div class="grid grid-cols-[15rem__1fr]  gap-4 items-center bg-transparent">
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

            <div class="grid grid-cols-[15rem__1fr]  gap-4 items-center bg-transparent">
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
            <div class="grid grid-cols-[15rem__1fr]  gap-4  bg-transparent">
              <Typography
                variant="leading"
                className="text-blue-gray-900 max-w-34 drop-shadow-md"
              >
                Rate:
              </Typography>
              <Rating value={data?.rate} readonly />
            </div>
          </>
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
