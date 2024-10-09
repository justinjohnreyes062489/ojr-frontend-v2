import { Roles } from "@/enums/roles";
import api from "./api";
const baseURL = process.env.BASE_URL;
const apiPrefix = "/ojr-backend";

const adminGetUsers = (userType, search = "") => {
  const response = api.get(
    `${apiPrefix}/admin/user/?user_type=${userType}&search=${search}`
  );
  return response;
};

const adminPostUsers = (data) => {
  const response = api.post(`${apiPrefix}/admin/user/`, data);
  return response;
};

const adminGetUser = (id) => {
  const response = api.patch(`${apiPrefix}/admin/user/${id}/`);
  return response;
};

const adminEditUser = (id, data) => {
  const response = api.patch(`${apiPrefix}/admin/user/${id}/`, data);
  return response;
};

const adminDeleteUser = (id) => {
  const response = api.delete(`${apiPrefix}/admin/user/${id}/`);
  return response;
};

const adminGetTickets = (status, search) => {
  const response = api.get(
    `${apiPrefix}/admin/tickets?status=${status}&search=${search}`
  );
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

const cancelAdminTicket = (id, data) => {
  const response = api.put(`${apiPrefix}/admin/cancel/ticket/${id}`, data);
  return response;
};

const getRequestTypes = () => {
  const response = api.get(`${apiPrefix}/request/type/`);
  return response;
};

const postRequestType = (data) => {
  const response = api.post(`${apiPrefix}/request/type/`, data);
  return response;
};

const editRequestType = (id, data) => {
  const response = api.patch(`${apiPrefix}/request/type/${id}/`, data);
  return response;
};

const deleteRequestType = (id) => {
  const response = api.delete(`${apiPrefix}/request/type/${id}/`);
  return response;
};

const getRequestSubTypes = (id) => {
  const response = api.get(`${apiPrefix}/request/type/${id}/`);
  return response;
};

const postRequestSubType = (data) => {
  const response = api.post(`${apiPrefix}/request-type/kind/`, data);
  return response;
};

const editRequestSubType = (id, data) => {
  const response = api.patch(`${apiPrefix}/request-type/kind/${id}/`, data);
  return response;
};

const deleteRequestSubType = (id) => {
  const response = api.delete(`${apiPrefix}/request-type/kind/${id}/`);
  return response;
};

const getDivisions = () => {
  const response = api.get(`${apiPrefix}/division/`);
  return response;
};

const postDivision = (data) => {
  const response = api.post(`${apiPrefix}/division/`, data);
  return response;
};

const patchDivision = (id, data) => {
  const response = api.patch(`${apiPrefix}/division/${id}/`, data);
  return response;
};

const deleteDivision = (id) => {
  const response = api.delete(`${apiPrefix}/division/${id}/`);
  return response;
};

const getHolidays = (year) => {
  const response = api.get(`${apiPrefix}/holidays/?year=${year}`);
  return response;
};

const postHolidays = (data) => {
  const response = api.post(`${apiPrefix}/holidays/`, data);
  return response;
};

const deleteHolidays = (id) => {
  const response = api.delete(`${apiPrefix}/holidays/${id}/`);
  return response;
};

const AdminService = {
  adminGetUser,
  adminEditUser,
  adminPostUsers,
  adminDeleteUser,
  adminGetUsers,
  adminGetTickets,
  adminTicketDetails,
  patchAdminTicket,
  cancelAdminTicket,
  getRequestTypes,
  editRequestType,
  deleteRequestType,
  postRequestType,
  getRequestSubTypes,
  postRequestSubType,
  editRequestSubType,
  deleteRequestSubType,
  getDivisions,
  postDivision,
  patchDivision,
  deleteDivision,
  getHolidays,
  postHolidays,
  deleteHolidays,
};

export default AdminService;
