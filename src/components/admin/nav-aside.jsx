"use client";

import React from "react";
import {
  Card,
  Typography,
  List,
  ListItem,
  ListItemPrefix,
  ListItemSuffix,
  Chip,
  Accordion,
  AccordionHeader,
  AccordionBody,
} from "@material-tailwind/react";
import {
  PresentationChartBarIcon,
  ShoppingBagIcon,
  UserCircleIcon,
  Cog6ToothIcon,
  InboxIcon,
  PowerIcon,
  TicketIcon,
  QueueListIcon,
} from "@heroicons/react/24/solid";
import { ChevronRightIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import { usePathname, useRouter } from "next/navigation";
import AuthService from "@/services/auth";
import useAuthStore from "@/store/authStore";

export function NavAside() {
  const { removeToken } = useAuthStore();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = React.useState(0);

  const handleOpen = (value) => {
    setOpen(open === value ? 0 : value);
  };

  const handleLogout = () => {
    AuthService.logout();
    router.push("/login");
    setTimeout(() => {
      removeToken();
    }, 200);
  };
  console.log(pathname.replace(/\/\d+$/, ""));

  return (
    <Card className="fixed h-[calc(100vh-2rem)] w-full max-w-[20rem] p-4 mt-2 shadow-xl bg-white/90 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 shadow-blue-gray-900/5">
      <div className="mb-2 p-4">
        <Typography variant="h5" className="text-blue-gray-900">
          Admin
        </Typography>
      </div>
      <List className="!text-blue-gray-900 [&_button]:text-white">
        <ListItem
          onClick={() => {
            setOpen(false);
            router.push("/admin/tickets");
          }}
          className={`hover:bg-blue-500 hover:text-white focus:bg-blue-500 focus:text-white !active:bg-blue-500 ${
            pathname === "/admin/tickets" &&
            "bg-blue-600 text-white pointer-events-none"
          }`}
        >
          <ListItemPrefix>
            <TicketIcon className="h-5 w-5" />
          </ListItemPrefix>
          Tickets
        </ListItem>
        <ListItem
          onClick={() => {
            setOpen(false);
            router.push("/admin/users");
          }}
          className={`hover:bg-blue-500 hover:text-white focus:bg-blue-500 focus:text-white !active:bg-blue-500 ${
            pathname.replace(/\/\d+$/, "") === "/admin/users" &&
            "bg-blue-600 text-white pointer-events-none"
          }`}
        >
          <ListItemPrefix>
            <UserCircleIcon className="h-5 w-5" />
          </ListItemPrefix>
          User Management
        </ListItem>
        <Accordion
          className="group "
          open={open === 1}
          icon={
            <ChevronDownIcon
              strokeWidth={2.5}
              className={`mx-auto text-blue-gray-900 group-hover:text-white  h-4 w-4 transition-transform ${
                open === 1 ? "rotate-180" : ""
              }`}
            />
          }
        >
          <ListItem
            className={`p-0 group [&_button]:text-white [&_p]:text-black  active:!bg-blue-600 focus:!bg-blue-600 hover:bg-blue-600 !hover:text-white ${
              pathname.replace(/\/\d+$/, "") === "/admin/request-types" ||
              pathname.replace(/\/\d+$/, "") === "/admin/divisions" ||
              pathname.replace(/\/\d+$/, "") === "/admin/holidays"
                ? " bg-blue-600 [&_p]:text-white [&_svg]:text-white "
                : null
            }`}
            selected={open === 1}
          >
            <AccordionHeader
              onClick={() => handleOpen(1)}
              className={`border-b-0 p-3 text-white`}
            >
              <ListItemPrefix className="">
                <QueueListIcon className="h-5 w-5 text-blue-gray-900 group-hover:text-white" />
              </ListItemPrefix>
              <Typography className="text-blue-gray-900  group-hover:text-white mr-auto font-normal">
                Services
              </Typography>
            </AccordionHeader>
          </ListItem>
          <AccordionBody className="py-1">
            <List className="p-0 text-blue-gray-900">
              <ListItem
                onClick={() => router.push("/admin/request-types")}
                className={`hover:bg-blue-500 hover:text-white focus:bg-blue-500 focus:text-white ${
                  pathname.replace(/\/\d+$/, "") === "/admin/request-types" &&
                  "bg-blue-600 text-white pointer-events-none"
                }`}
              >
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={3} className="h-3 w-5" />
                </ListItemPrefix>
                Request Types
              </ListItem>
              <ListItem
                className={`hover:bg-blue-500 hover:text-white focus:bg-blue-500 focus:text-white ${
                  pathname.replace(/\/\d+$/, "") === "/admin/divisions" &&
                  "bg-blue-600 text-white pointer-events-none"
                }`}
                onClick={() => {
                  router.push("/admin/divisions");
                }}
              >
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={3} className="h-3 w-5" />
                </ListItemPrefix>
                Division
              </ListItem>
              <ListItem
                className={`hover:bg-blue-500 hover:text-white focus:bg-blue-500 focus:text-white ${
                  pathname.replace(/\/\d+$/, "") === "/admin/holidays" &&
                  "bg-blue-600 text-white pointer-events-none"
                }`}
                onClick={() => {
                  router.push("/admin/holidays");
                }}
              >
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={3} className="h-3 w-5" />
                </ListItemPrefix>
                Holidays
              </ListItem>
            </List>
          </AccordionBody>
        </Accordion>

        <ListItem onClick={handleLogout}>
          <ListItemPrefix>
            <PowerIcon className="h-5 w-5" />
          </ListItemPrefix>
          Log Out
        </ListItem>
      </List>
    </Card>
  );
}
