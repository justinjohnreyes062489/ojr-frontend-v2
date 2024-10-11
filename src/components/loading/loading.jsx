"use client";
import { useState } from "react";
import style from "./loading.module.css";

export default function LoadingScreen({ backgroundColor }) {
  const color = "bg-white/60 opacity-95 backdrop-blur-sm";

  return (
    <div
      class={`h-full z-[9999] fixed flex items-center justify-center  ${color} m-auto inset-0`}
    >
      <div className={style.loadingio_spinner_rolling_k0py9q0in9}>
        <div className={style.ldio_pns7qvcu8d}>
          <div></div>
        </div>
      </div>
    </div>
  );
}
