"use client";

import LoadingScreen from "@/components/loading/loading";
import { Card } from "@material-tailwind/react";

export default function Loading() {
  // You can add any UI inside Loading, including a Skeleton.
  return (
    <>
      {" "}
      <LoadingScreen />
    </>
  );
}
