import { formatDateToIso } from "./formatDate";

export const buildQueryData = (params) => {
  const query = [`page[limit]=${params.pageLimit}`, `page[offset]=${params.pageOffset}`];
  const searchString = params.search?.toLowerCase().trim();

  if (searchString) {
    query.push(`filter[search]=${searchString}`);
  }

  const currentDate = new Date();
  const pastDate = new Date(currentDate);
  pastDate.setDate(currentDate.getDate() - 90);

  const formattedCurrentDate = formatDateToIso(currentDate);
  const formattedPastDate = formatDateToIso(pastDate);

  if (params.from) {
    query.push(`filter[from]=${formatDateToIso(params.from)}`);
  } else {
    query.push(`filter[from]=${formattedPastDate}`);
  }

  if (params.to) {
    query.push(`filter[to]=${formatDateToIso(params.to)}`);
  } else {
    query.push(`filter[to]=${formattedCurrentDate}`);
  }

  if (params.sort) {
    query.push(`sort=${params.order === "ascending" ? "" : "-"}${params.sort}`);
  }

  return `?${query.join("&")}`;
};

export const buildExportQueryData = (params) => {
  const query = [];

  const currentDate = new Date();
  const pastDate = new Date(currentDate);
  pastDate.setDate(currentDate.getDate() - 90);

  const formattedCurrentDate = formatDateToIso(currentDate);
  const formattedPastDate = formatDateToIso(pastDate);

  if (params.from) {
    query.push(`filter[from]=${formatDateToIso(params.from)}`);
  } else {
    query.push(`filter[from]=${formattedPastDate}`);
  }

  if (params.to) {
    query.push(`filter[to]=${formatDateToIso(params.to)}`);
  } else {
    query.push(`filter[to]=${formattedCurrentDate}`);
  }

  return `?${query.join("&")}`;
};
