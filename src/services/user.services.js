import api from "./api";
const baseURL = process.env.BASE_URL;
const apiPrefix = "/ojr-backend";

const getSelfUser = () => {
  const response = api.get(`${apiPrefix}/user/`);
  return response;
};

const patchUserProfile = (params) => {
  const response = api.patch(`${apiPrefix}/user/`, params, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response;
};

const getRequestType = () => {
  const response = api.get(`${apiPrefix}/request/type/`);
  return response;
};

const getUserTickets = (status, search) => {
  const response = api.get(
    `${apiPrefix}/user/ticket?status=${status}&search=${search}`
  );
  return response;
};

const userAddTicket = (data) => {
  const response = api.post(`${apiPrefix}/user/ticket`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response;
};

const ticketDetails = (id) => {
  const response = api.get(`${apiPrefix}/user/ticket/${id}`);
  return response;
};

const patchTicketRate = (id, data) => {
  const response = api.patch(`${apiPrefix}/user/ticket/${id}/`, data);
  return response;
};

const UserService = {
  getSelfUser,
  getRequestType,
  userAddTicket,
  getUserTickets,
  ticketDetails,
  patchTicketRate,
  patchUserProfile,
};

export default UserService;
