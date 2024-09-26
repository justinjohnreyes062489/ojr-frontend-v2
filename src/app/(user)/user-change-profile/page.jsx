"use client";

import ProfileDetailsForm from "@/components/common/profile-details-form";

const UserChangeProfile = () => {
  return (
    <>
      <main className="flex min-h-screen flex-row  justify-center items-start ">
        <ProfileDetailsForm role={"USER"} />
      </main>
    </>
  );
};

export default UserChangeProfile;
