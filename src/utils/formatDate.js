export const formatDateToIso = (date) => {
  const dateObject = new Date(date);
  return dateObject.toISOString();
};
