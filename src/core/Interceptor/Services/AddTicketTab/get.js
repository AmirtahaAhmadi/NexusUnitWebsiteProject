import apiClient from "../../interceptor";

export const GetMyTickets = ({ pageNumber, perPage, query }) => {
  return apiClient.get("/ticket/AllTicketsMineUser", {
    params: {
      pageNumber,
      perPage,
      query,
    },
  });
};

export const GetTicketChatDetail = ({ id }) => {
  return apiClient.get(`/ticket/message/chatDetailUser/${id}`);
};

export const GetTicketAutoComplete = ({ text }) => {
  return apiClient.get(`/ticket/autoComplete/${text}`);
};