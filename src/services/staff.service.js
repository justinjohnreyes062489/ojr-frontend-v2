import api from "./api";
const baseURL = process.env.BASE_URL;
const apiPrefix = "/ojr-backend";

const getStaffTickets = (status, search) => {
  const response = api.get(
    `${apiPrefix}/staff/ticket?status=${status}&search=${search}`
  );
  return response;
};

const getStaffTicketDetails = (id) => {
  const response = api.get(`${apiPrefix}/staff/ticket/${id}`);
  return response;
};

const patchStaffTicket = (id, data) => {
  const response = api.patch(`${apiPrefix}/staff/ticket/${id}`, data);
  return response;
};

const StaffService = {
  getStaffTickets,
  getStaffTicketDetails,
  patchStaffTicket,
};

export default StaffService;
