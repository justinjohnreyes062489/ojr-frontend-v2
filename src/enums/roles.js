const Roles = Object.freeze({
  USER: "USER",
  ADMIN: "ADMIN",
  STAFF: "STAFF",
  // add other roles here
});

const OptionType = Object.freeze({
  OTHER: "Other",
});

const StatusType = Object.freeze({
  COMPLETED: "COMPLETED",
  NEW: "NEW",
  INPROGRESS: "INPROGRESS",
  CANCELLED: "CANCELLED",
});

export { Roles, OptionType, StatusType };
