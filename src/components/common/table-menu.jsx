import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Button, Input, Tab, Tabs, TabsHeader } from "@material-tailwind/react";
import React from "react";

const TableMenu = ({
  handleInput,
  handleActiveTab,
  activeTab,
  handleExport,
  isAdmin,
  isStaff = false,
}) => {
  const TABS = [
    {
      label: "All",
      value: "ALL",
    },
    ...(!isStaff
      ? [
          {
            label: "New",
            value: "NEW",
          },
        ]
      : []),
    {
      label: "In Progress",
      value: "INPROGRESS",
    },
    {
      label: "Completed",
      value: "COMPLETED",
    },
    ...(isAdmin
      ? [
          {
            label: "Deadline",
            value: "DEADLINE",
          },
        ]
      : []),
  ];
  return (
    <div className="flex flex-col gap-2">
      <Button
        size="sm"
        className="rounded-none max-w-36 relative self-end bg-blue-700"
        onClick={handleExport}
      >
        Export Data
      </Button>
      <div className="flex flex-col items-center justify-between gap-5 md:flex-row ">
        <Tabs
          className={`w-full max-w-[38rem]  md:max-w-[${
            isAdmin ? "45rem" : "35rem"
          }] [&_ul]:!bg-transparent  [&_li]:!text-blue-gray-900`}
          value={activeTab}
        >
          <TabsHeader
            indicatorProps={{
              className:
                "bg-transparent border-b-2 border-blue-800 shadow-none rounded-none",
            }}
          >
            {TABS.map(({ label, value }) => {
              return (
                <Tab
                  key={value}
                  value={value}
                  onClick={() => handleActiveTab(value)}
                >
                  &nbsp;&nbsp;{label}&nbsp;&nbsp;
                </Tab>
              );
            })}
          </TabsHeader>
        </Tabs>
        <div className="w-full md:w-56">
          <Input
            label="Search"
            icon={
              <MagnifyingGlassIcon className="h-5 w-5 text-blue-gray-900" />
            }
            color="black"
            onChange={handleInput}
          />
        </div>
      </div>
    </div>
  );
};

export default TableMenu;
