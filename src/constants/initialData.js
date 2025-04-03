export const eventsListHeaders = [
  { name: "checkbox", headerName: "", sortable: false, width: 1 },
  { name: "eventName", headerName: "name", sortable: true, width: 3 },
  { name: "timeUnixNano", headerName: "date", sortable: true, width: 2 },
  { name: "attributes.event.user.name", headerName: "user", sortable: true, width: 2 },
  { name: "resource.service.name", headerName: "service", sortable: true, width: 2 },
  { name: "resource.cloud.resource_id", headerName: "resource", sortable: true, width: 2 },
];

export const initialDateTimeInterval = {
  startDate: "",
  endDate: ""
}