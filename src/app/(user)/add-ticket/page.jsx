"use client";

import React, { useEffect, useState } from "react";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Input,
  Checkbox,
  Button,
  Select,
  Option,
  Alert,
  Breadcrumbs,
  Spinner,
  select,
} from "@material-tailwind/react";
import UserService from "@/services/user.services";
import useSWR from "swr";
import { useForm } from "react-hook-form";
import { Bounce, Flip, toast, ToastContainer } from "react-toastify";
import { useRouter, useSearchParams } from "next/navigation";
import "react-toastify/dist/ReactToastify.css";
import { ArrowLongRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { OptionType } from "@/enums/roles";

const AddTicket = () => {
  const router = useRouter();
  const [selectedType, setSelectedType] = useState(null);
  const [subtypes, setSubtypes] = useState([]);
  const [showAlert, setShowAlert] = useState(null);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [otherField, setOtherField] = useState(false);
  const searchParams = useSearchParams();

  // File upload state
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [fileLimit, setFileLimit] = useState(false);

  const handleUploadFiles = (files) => {
    const MAX_COUNT = 3;
    const MAX_FILENAME_LENGTH = 50;
    setUploadedFiles(() => []);
    const uploaded = []; // Start with an empty array for uploaded files
    let limitExceeded = false;

    files.some((file) => {
      // Check if the file is already uploaded
      uploaded.push(file); // Add new file to the uploaded array
      // Check the number of uploaded files against the limit

      if (uploaded.length > MAX_COUNT) {
        setFileLimit("maxCount");
        limitExceeded = true; // Set limitExceeded to true
        return true; // Stop the iteration
      }
      if (file.name.length > MAX_FILENAME_LENGTH) {
        setFileLimit("maxCharacters");
        limitExceeded = true;
        return true; // Stop the iteration for this file
      }
    });

    // If file limit is not exceeded, update the state with the new files
    if (!limitExceeded) {
      setFileLimit(null);
      setUploadedFiles(uploaded);
    }
  };

  const handleFileEvent = (e) => {
    const chosenFiles = Array.prototype.slice.call(e.target.files);
    setUploadedFiles(() => []);
    handleUploadFiles(chosenFiles);
  };

  console.log(uploadedFiles);
  useEffect(() => {
    const has_pending_rate = searchParams.get("has_pending_rate");
    if (!has_pending_rate) {
      router.push("/user-dashboard");
    }
  }, [searchParams]);

  const toastSettings = {
    position: "bottom-right",
    autoClose: 1800,
    hideProgressBar: false,
    theme: "dark",
    pauseOnHover: false,
    closeOnClick: true,
    transition: Flip,
  };

  const {
    handleSubmit,
    register,
    setValue,
    formState: { errors },
    reset,
  } = useForm({ shouldUnregister: true });

  const getRequestType = async () => {
    const response = await UserService.getRequestType();
    return response.data;
  };

  const { data, isLoading, error, mutate, isValidating } = useSWR(
    "requestType",
    getRequestType
  );

  const handleRequestTypeChange = (e) => {
    setUploadedFiles(() => []);
    reset();
    setValue("request_type", e);
    if (e === OptionType.OTHER) {
      setOtherField(true);
      setValue("other_input", null);
    } else {
      setOtherField(false);
    }
    const selectedData = data.find((item) => item.name === e);
    setSelectedType(selectedData);
    setSubtypes(selectedData ? selectedData.request_subtype : []);
  };

  const handleRequestSubTypeChange = (e) => {
    if (e === OptionType.OTHER) {
      setOtherField(true);
      setValue("other_input", null);
    } else {
      setOtherField(false);
    }
    setValue("request_subtype", e);
  };

  const onSubmit = async (data) => {
    // Extract the first file from the array

    // Check if the necessary properties are present
    const hasRequiredProps =
      data.hasOwnProperty("request_type") &&
      data.hasOwnProperty("request_subtype") &&
      data.hasOwnProperty("subtype_description");
    // Check for invalid input
    const isInvalidInput =
      (data.request_type === OptionType.OTHER && !data.other_input) ||
      (data.request_subtype === OptionType.OTHER && !data.other_input) ||
      data?.uploaded_post_files.length > 3;
    if (isInvalidInput) {
      setShowAlert("Check required fields !");
      return;
    } else if (data.request_type === OptionType.OTHER) {
      data.request_subtype = "N/A";
      data.request_type = `Other - ${data.other_input}`;
    } else if (data.request_subtype === OptionType.OTHER) {
      data.request_subtype = `Other - ${data.other_input}`;
    } else if (!hasRequiredProps) {
      setShowAlert("Check Required Fields");
      return;
    }
    delete data.other_input;
    const formData = new FormData();

    formData.append("request_type", data.request_type);
    formData.append("request_subtype", data.request_subtype);
    formData.append("subtype_description", data.subtype_description);

    // Append files
    Array.from(data.uploaded_post_files).forEach((file) => {
      formData.append("uploaded_post_files", file);
    });
    // Set submit status and remove unnecessary input
    setSubmitStatus("loading");
    // Handle API request (currently commented out)

    try {
      const response = await UserService.userAddTicket(formData);
      console.log(response);
      setSubmitStatus("success");
      setShowAlert(null);
      toast("Ticket Submitted Successfully!", {
        type: "success",
        isLoading: false,
        ...toastSettings,
        onClose: () => {
          console.log("Toast closed!");
          router.push("/user-dashboard");
        },
      });
    } catch (error) {
      console.log(error);
      if (error?.response?.data.uploaded_post_files) {
        setShowAlert(error?.response?.data.uploaded_post_files[0]);
        setSubmitStatus(null);
      }
    }
  };

  return (
    <>
      <main className="flex relative min-h-screen flex-col justify-center items-center">
        <div className="relative -mt-[10rem]">
          <Breadcrumbs className="mb-1  drop-shadow-sm  bg-white/90  [&>li]:cursor-none  ">
            <Link
              href={"/user-dashboard"}
              className="flex  items-center hover:text-blue-700 w-fit"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4.5 mb-0.5 mr-1"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
              <Typography className=" ">Dashboard</Typography>
            </Link>
            <Typography className="opacity-60  text-blue-gray-900  cursor-default">
              {" "}
              Add Ticket
            </Typography>
          </Breadcrumbs>

          <ToastContainer />
          <Card className="flex flex-col gap-2 justify-center w-[min(95vw,57rem)] p-5  h-full  bg-white/85  rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 border shadow-md border-gray-100/20">
            <Typography
              variant="lead"
              className="font-semibold text-blue-gray-900 drop-shadow-sm uppercase"
            >
              Add Ticket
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
                  onClose={() => setShowAlert(false)}
                >
                  {showAlert}
                </Alert>
              </div>
            </div>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className={`${
                submitStatus && "pointer-events-none"
              } flex gap-3 flex-col [&_label]:!text-blue-gray-900 [&_span]:!text-blue-gray-900  [&_ul_li]:!text-black [&_ul]:backdrop-blur-lg [&_ul]:backdrop-filter [&_ul]:bg-opacity-95`}
            >
              {data ? (
                <Select
                  color="black"
                  variant="standard"
                  size="lg"
                  label="Type of Request*"
                  required
                  onChange={handleRequestTypeChange}
                >
                  {data?.map((item, index) => (
                    <Option key={index} value={item.name}>
                      {item?.name}
                    </Option>
                  ))}
                </Select>
              ) : (
                <Select
                  color="blue-gray"
                  variant="standard"
                  size="lg"
                  label="Type of Request*"
                  value="N/A"
                  required
                >
                  <Option></Option>
                </Select>
              )}
              <div
                className={`${
                  selectedType?.name === "Other"
                    ? "grid grid-rows-[0fr] -my-2"
                    : "grid grid-rows-[1fr]  "
                } transition-all duration-200 ease-in `}
              >
                <div
                  className={` ${
                    !selectedType
                      ? "pointer-events-none cursor-none [&_*]:opacity-50"
                      : selectedType?.name === "Other"
                      ? "overflow-hidden "
                      : null
                  } `}
                >
                  <Select
                    color="blue-gray"
                    variant="standard"
                    size="lg"
                    label={
                      selectedType
                        ? `${selectedType?.name}*`
                        : "Request Subtype"
                    }
                    className=" "
                    value={selectedType?.name === "Other" && null}
                    onChange={handleRequestSubTypeChange}
                    required
                  >
                    {subtypes?.map((item, index) => (
                      <Option key={index} value={item.name}>
                        {item?.name}
                      </Option>
                    ))}
                  </Select>
                </div>
              </div>
              <div
                className={`${
                  !otherField
                    ? "grid grid-rows-[0fr] -my-2"
                    : "grid grid-rows-[1fr]  "
                } transition-all duration-200 ease-in  `}
              >
                <div
                  className={` [&_input]:!text-blue-gray-900 overflow-hidden ${
                    otherField && "py-1"
                  }   `}
                >
                  <Input
                    variant="standard"
                    label="Input for Other*"
                    placeholder=""
                    color="black"
                    className=""
                    {...register("other_input")}
                  />
                </div>
              </div>
              <div class="mt-3">
                <div class="relative w-full min-w-[200px]">
                  <textarea
                    class="peer h-full min-h-[100px] w-full resize-none rounded-none border border-blue-gray-900 border-t-transparent bg-transparent px-3 py-2.5 font-sans text-sm font-normal text-blue-gray-900 outline outline-0 transition-all placeholder-shown:border placeholder-shown:border-blue-gray-900 placeholder-shown:border-t-blue-gray-900 focus:border-1 focus:border-blue-gray-900 focus:border-t-transparent focus:outline-0 disabled:resize-none disabled:border-0 disabled:bg-blue-gray-50"
                    placeholder=""
                    {...register("subtype_description", { required: true })}
                    required
                  ></textarea>
                  <label class="before:content[' '] after:content[' '] pointer-events-none absolute left-0 -top-1.5 flex h-full w-full select-none text-[12px] font-normal leading-tight text-blue-gray-900 transition-all before:pointer-events-none before:mt-[6.5px] before:mr-1 before:box-border before:block before:h-1.5 before:w-2.5 before:rounded-none before:border-t before:border-l before:border-blue-gray-900 before:transition-all after:pointer-events-none after:mt-[6.5px] after:ml-1 after:box-border after:block after:h-1.5 after:w-2.5 after:flex-grow after:rounded-none after:border-t after:border-r after:border-blue-gray-900 after:transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:leading-[3.75] peer-placeholder-shown:text-blue-gray-900 peer-placeholder-shown:before:border-transparent peer-placeholder-shown:after:border-transparent peer-focus:text-[11px] peer-focus:leading-tight peer-focus:text-blue-gray-900 peer-focus:before:border-t-1 peer-focus:before:border-l-1 peer-focus:before:border-blue-gray-900 peer-focus:after:border-t-1 peer-focus:after:border-r-1 peer-focus:after:border-blue-gray-900 peer-disabled:text-transparent peer-disabled:before:border-transparent peer-disabled:after:border-transparent peer-disabled:peer-placeholder-shown:text-white">
                    Request Details
                  </label>
                </div>
              </div>
              <div>
                <label
                  className="block  mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  for="file_input"
                >
                  Upload file (Optional)
                </label>
                <input
                  className="file:h-8 file:border rounded-sm file:shadow-sm file:border-none file:bg-blue-700 file:text-md file:text-white block w-full text-sm text-blue-gray-900 border border-gray-800  cursor-pointer bg-white/10 backdrop-filter backdrop-blur-md bg-opacity-10 dark:text-gray-400 focus:outline-none"
                  aria-describedby="file_input_help"
                  id="file_input"
                  type="file"
                  {...register("uploaded_post_files")}
                  onChange={handleFileEvent}
                  multiple
                />
                <p
                  class="mt-1 text-sm text-gray-900 dark:text-gray-900"
                  id="file_input_help"
                >
                  (Upload up to 3 files only, max. 5MB. Allowed files: DOC,
                  DOCX, XLS, PDF, JPG, PNG).
                </p>
                <p className="text-red-600">
                  {fileLimit === "maxCount"
                    ? `You have reached the maximum file limit.`
                    : fileLimit === "maxCharacters"
                    ? `File name can only have a maximum of 50 characters.`
                    : null}
                </p>
                <ul className=" mt-1 bg-transparent">
                  {uploadedFiles.map((file, index) => (
                    <li key={index} className="bg-transparent ml-1">
                      {index + 1}. {file.name}
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                type="submit"
                color="black"
                className="rounded-none bg-blue-700 flex justify-center gap-2 transition-all duration-300"
                disabled={
                  ["loading", "success"].includes(submitStatus) || fileLimit
                }
              >
                {submitStatus === "loading" ? (
                  <Spinner className="h-4 w-4" />
                ) : (
                  "Submit"
                )}
              </Button>
            </form>
          </Card>
        </div>
      </main>
    </>
  );
};

export default AddTicket;
