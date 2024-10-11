import React from "react";
import { ArrowLongRightIcon } from "@heroicons/react/24/solid";
import {
  Breadcrumbs,
  Card,
  Timeline,
  TimelineConnector,
  TimelineHeader,
  TimelineIcon,
  TimelineItem,
  Typography,
} from "@material-tailwind/react";
import Moment from "react-moment";

const TicketHistory = ({ data }) => {
  return (
    <div className="w-full">
      <Timeline className="rounded-none">
        {data?.ticket_logs_data?.map((log, index) => {
          const isLastItem = index === data?.ticket_logs_data.length - 1; // Check if it's the last item

          return (
            <TimelineItem
              className={`${!isLastItem ? "h-[5.5rem]" : "h-15"} rounded-none`}
              key={index}
            >
              {!isLastItem ? (
                <TimelineConnector className="!w-[78px] [&>span]:bg-blue-gray-800 " />
              ) : null}
              <TimelineHeader className="rounded-none relative  border border-blue-gray-50 bg-white py-3 pl-4 pr-8 shadow-lg shadow-blue-gray-900/5">
                <TimelineIcon className="p-0 bg-transparent" variant="ghost">
                  <Typography variant="small" className="font-semibold">
                    {index + 1}
                  </Typography>
                </TimelineIcon>
                <div className="flex flex-col">
                  <Typography
                    variant="small"
                    className="font-semibold"
                    color="blue-gray"
                  >
                    {log.description}
                  </Typography>
                  <Typography
                    variant="small"
                    color="gray"
                    className="font-normal"
                  >
                    <Moment
                      date={log.date_created}
                      format="MMM D  YYYY, h:mm A"
                    />
                  </Typography>
                </div>
              </TimelineHeader>
            </TimelineItem>
          );
        })}
      </Timeline>
    </div>
  );
};

export default TicketHistory;
