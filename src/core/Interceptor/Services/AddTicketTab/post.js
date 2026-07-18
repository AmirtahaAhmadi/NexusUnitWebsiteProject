import apiClient from "../../interceptor";

export const CreateTicket = (data) => {
  return apiClient.post("/ticket/createTicket", data);
};

export const SendUserMessage = (data) => {
  return apiClient.post("/ticket/message/sendUser", data);
};