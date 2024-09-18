import { Roles } from "@/enums/roles";
import api from "./api";
const baseURL = process.env.BASE_URL;
const apiPrefix = "/ojr-backend";

const adminGetUsers = (userType) => {
  const response = api.get(`${apiPrefix}/admin/user/?user_type=${userType}`);
  return response;
};

const adminGetTickets = () => {
  const response = api.get(`${apiPrefix}/admin/tickets`);
  return response;
};

const adminTicketDetails = (id) => {
  const response = api.get(`${apiPrefix}/admin/ticket/${id}`);
  return response;
};

const patchAdminTicket = (id, data) => {
  const response = api.patch(`${apiPrefix}/admin/ticket/${id}`, data);
  return response;
};

const AdminService = {
  adminGetUsers,
  adminGetTickets,
  adminTicketDetails,
  patchAdminTicket,
};

export default AdminService;
