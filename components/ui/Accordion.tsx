"use client";

import { useState } from "react";

interface AccordionProps {
  number: string;
  title: string;
  description: string;
  defaultOpen?: boolean;
}

export default function Accordion({
  number,
  title,
  description,
  defaultOpen = false,
}: AccordionProps) {
  const [open, setOpen] =
    useState(defaultOpen);

  return (
    <div
      className={`
        rounded-[32px]
        border
        border-[#191A23]
        overflow-hidden
        shadow-[0_5px_0_#191A23]
        transition-all
        duration-300
        ${
          open
            ? "bg-[#B9FF66]"
            : "bg-white"
        }
      `}
    >
      <button
        onClick={() =>
          setOpen(!open)
        }
        className="
          w-full
          p-8
          flex
          items-center
          justify-between
        "
      >
        <div className="flex items-center gap-6">

          <span className="text-5xl font-bold">
            {number}
          </span>

          <h3 className="text-2xl font-semibold">
            {title}
          </h3>

        </div>

        <div
          className="
            w-12
            h-12
            rounded-full
            border
            flex
            items-center
            justify-center
            text-3xl
          "
        >
          {open ? "−" : "+"}
        </div>
      </button>

      {open && (
        <div className="px-8 pb-8">
          <div className="border-t pt-6">
            <p>{description}</p>
          </div>
        </div>
      )}
    </div>
  );
}