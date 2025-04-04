export const formatDateToIso = (date) => {
  const dateObject = new Date(date);
  return dateObject.toISOString();
};

export const formatDateToLocale = (timeUnixNano) => {
  const milliseconds = timeUnixNano / 1000000;
  const date = new Date(milliseconds);
  return date.toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};
