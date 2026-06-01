export const toLocalDate = (dateString) => {
  return new Date(dateString).toLocaleDateString(undefined, {
    year: "2-digit",
    month: "2-digit",
    day: "2-digit",
  });
};
