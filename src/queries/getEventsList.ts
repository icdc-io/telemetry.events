import { getFullPath } from "@/AppConstants";
import { EVENTS_URL } from "@/AppConstants";
import { ExtendedEventFields } from "@/constants/initialData";
import type {
	EventsResponseType,
	ResourceLogType,
} from "@/constants/initialData";
import type { QueryObjectType } from "@/utilities/buildQueryData";
import { useFetchData } from "container/Api";

export const getEventsList = (
	queryParams: QueryObjectType,
	options: Record<string, unknown>,
) =>
	useFetchData({
		endpoint: getFullPath(EVENTS_URL),
		params: queryParams,
		...options,
		select: (events: EventsResponseType) => ({
			total: events.total,
			resourceLogs: events.data.resourceLogs.map((log: ResourceLogType) => ({
				...log,
				[ExtendedEventFields.TIME_UNIX_NANO]:
					log.scopeLogs[0].logRecords[0].timeUnixNano,
				[ExtendedEventFields.EVENT_NAME]:
					log.scopeLogs[0].logRecords[0].eventName,
				[ExtendedEventFields.RESOURCE_USER_NAME]: log.resource.attributes?.find(
					(attr) => attr.key === "user.name",
				)?.value.stringValue,
				[ExtendedEventFields.EVENT_USER_NAME]:
					log.scopeLogs[0].logRecords[0].attributes?.find(
						(attr) => attr.key === "event.user.name",
					)?.value.stringValue,
				[ExtendedEventFields.EVENT_ID]:
					log.scopeLogs[0].logRecords[0].attributes?.find(
						(attr) => attr.key === "event.id",
					)?.value.stringValue,
				[ExtendedEventFields.RESOURCE_SERVICE_NAME]:
					log.resource.attributes?.find((attr) => attr.key === "service.name")
						?.value.stringValue,
				[ExtendedEventFields.RESOURCE_CLOUD_RESOURCE_ID]:
					log.resource.attributes?.find(
						(attr) => attr.key === "cloud.resource_id",
					)?.value.stringValue,
				[ExtendedEventFields.RESOURCE_CLOUD_RESOURCE_NAME]:
					log.resource.attributes?.find(
						(attr) => attr.key === "cloud.resource_name",
					)?.value.stringValue,
				[ExtendedEventFields.RESOURCE_CLOUD_RESOURCE_LINK]:
					log.resource.attributes?.find(
						(attr) => attr.key === "cloud.resource_link",
					)?.value.stringValue,
			})),
		}),
	});
