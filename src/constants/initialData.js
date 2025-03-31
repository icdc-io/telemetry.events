export const eventsListHeaders = [
  { name: "checkbox", headerName: "", sortable: false, width: 1 },
  { name: "resource.attributes[0].key", headerName: "name", sortable: true, width: 3 },
  { name: "timestamp", headerName: "date", sortable: true, width: 2 },
  { name: "user", headerName: "user", sortable: true, width: 2 },
  { name: "service", headerName: "service", sortable: true, width: 1 },
  { name: "resourse", headerName: "resourse", sortable: true, width: 1 },
];

export const initialEventsParams = {
  search: "",
  startDate: "",
  endDate: ""
}