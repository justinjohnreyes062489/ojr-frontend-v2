import React from "react";

import { Button, Spinner } from "@material-tailwind/react";
import { SubmitStatus } from "@/enums/general";

const SubmitButton = ({
  submitStatus,
  buttonText,
  className,
  successText,
  type = "submit",
}) => {
  return (
    <Button
      type={type}
      className={`rounded-none ${className}`}
      disabled={submitStatus === SubmitStatus.LOADING}
    >
      <span className="flex justify-center items-center gap-3">
        {submitStatus === SubmitStatus.LOADING ? (
          <Spinner className="h-4 w-4" />
        ) : submitStatus === SubmitStatus.SUCCESS ? (
          successText
        ) : (
          buttonText
        )}
      </span>
    </Button>
  );
};

export default SubmitButton;
