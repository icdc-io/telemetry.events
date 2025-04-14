export const getFullPath = (url: string) => `/api/event/v1${url}`;
export const eventsExportPath = (startDate: string, endDate: string) =>
	getFullPath(
		`/events/download?filter[from]=${startDate}&filter[to]=${endDate}`,
	);

export const EVENTS_URL = "/events";

export const eventUrl = (eventId: string) => `${EVENTS_URL}/${eventId}`;
