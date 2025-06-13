export const getFullPath = (url: string) => `/api/event/v1${url}`;

export const EVENTS_URL = "/events";
export const EVENTS_EXPORT_URL = "/events/download";
export const eventUrl = (eventId: string) => `${EVENTS_URL}/${eventId}`;
