import api from "./api";
const baseURL = process.env.BASE_URL;
const apiPrefix = "/ojr-backend";

const getSelfUser = () => {
  const response = api.get(`${apiPrefix}/user/`);
  return response;
};

const getRequestType = () => {
  const response = api.get(`${apiPrefix}/request/type/`);
  return response;
};

const getUserTickets = () => {
  const response = api.get(`${apiPrefix}/user/ticket`);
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

const UserService = {
  getSelfUser,
  getRequestType,
  userAddTicket,
  getUserTickets,
};

export default UserService;
