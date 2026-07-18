import apiClient from "../../interceptor";

export const AcceptTicket = ({ ticketId }) => {
  return apiClient.patch(`/ticket/acceptTicket/${ticketId}`);
};

export const CheckExistTicket = ({ title }) => {
  return apiClient.patch("/ticket/checkExistTicket", null, {
    params: {
      title,
    },
  });
};