import { eventUrl, getFullPath } from "@/AppConstants";
import type { EventsType } from "@/constants/initialData";
import { useFetchData } from "container/Api";

export const getEventDetails = (eventId: string) =>
	useFetchData({
		endpoint: getFullPath(eventUrl(eventId)),
		enabled: !!eventId,
		select: (event: EventsType) => event.resourceLogs[0],
	});
