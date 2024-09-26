"use client";

import ProfileDetailsForm from "@/components/common/profile-details-form";

const StaffChangeProfile = () => {
  return (
    <>
      <main className="flex min-h-screen flex-row  justify-center items-start ">
        <ProfileDetailsForm role={"STAFF"} />
      </main>
    </>
  );
};

export default StaffChangeProfile;
