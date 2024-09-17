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

const AdminService = {
  adminGetUsers,
  adminGetTickets,
  adminTicketDetails,
};

export default AdminService;
