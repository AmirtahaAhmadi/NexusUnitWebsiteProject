import apiClient from "../../interceptor";

export const patchRemoveAccount = (id) => {
  return apiClient.patch("/v2/multiAccount/removeAccount/" + id, {
    params: {
      id: id,
    },
  });
};

export const patchActiveAccount = (id) => {
  return apiClient.patch("/v2/multiAccount/activeAccount/" + id, {
    params: {
      id: id,
    },
  });
};
