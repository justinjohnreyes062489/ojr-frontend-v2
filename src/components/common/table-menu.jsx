import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Button, Input, Tab, Tabs, TabsHeader } from "@material-tailwind/react";
import React from "react";

const TABS = [
  {
    label: "All",
    value: "all",
  },
  {
    label: "Pending",
    value: "PENDING",
  },
  {
    label: "Ongoing",
    value: "ONGOING",
  },
  {
    label: "Completed",
    value: "COMPLETED",
  },
];

const TableMenu = ({
  handleInput,
  handleActiveTab,
  activeTab,
  handleExport,
}) => {
  return (
    <div className="flex flex-col gap-2">
      <Button
        size="sm"
        className="rounded-none max-w-36 relative self-end"
        onClick={handleExport}
      >
        Export Data
      </Button>
      <div className="flex flex-col items-center justify-between gap-5 md:flex-row ">
        <Tabs
          className="w-full md:w-max [&_ul]:!bg-transparent  [&_li]:!text-blue-gray-200"
          value={activeTab}
        >
          <TabsHeader
            indicatorProps={{
              className:
                "bg-transparent border-b-2 border-blue-500 shadow-none rounded-none",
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
              <MagnifyingGlassIcon className="h-5 w-5 text-blue-gray-200" />
            }
            color="white"
            onChange={handleInput}
          />
        </div>
      </div>
    </div>
  );
};

export default TableMenu;
