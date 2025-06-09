export type DateTimeIntervalType = {
	startDate: Date | undefined;
	endDate: Date | undefined;
};
type EventsListHeadersType = {
	name: string;
	headerName: string;
	sortable: boolean;
	width: number;
};

export enum SortDirection {
	ASCENDING = "ascending",
	DESCENDING = "descending",
}

export enum ExtendedEventFields {
	TIME_UNIX_NANO = "timeUnixNano",
	EVENT_ID = "eventId",
	EVENT_NAME = "eventName",
	RESOURCE_USER_NAME = "resource.user.name",
	EVENT_USER_NAME = "attributes.event.user.name",
	RESOURCE_SERVICE_NAME = "resource.service.name",
	RESOURCE_CLOUD_RESOURCE_ID = "resource.cloud.resource_id",
	RESOURCE_CLOUD_RESOURCE_NAME = "resource.cloud.resource_name",
	RESOURCE_CLOUD_RESOURCE_LINK = "resource.cloud.resource_link",
}

export const eventsListHeaders: EventsListHeadersType[] = [
	{ name: "checkbox", headerName: "", sortable: false, width: 1 },
	{
		name: ExtendedEventFields.EVENT_NAME,
		headerName: "name",
		sortable: true,
		width: 3,
	},
	{
		name: ExtendedEventFields.TIME_UNIX_NANO,
		headerName: "date",
		sortable: true,
		width: 2,
	},
	{
		name: ExtendedEventFields.EVENT_USER_NAME,
		headerName: "user",
		sortable: true,
		width: 2,
	},
	{
		name: ExtendedEventFields.RESOURCE_SERVICE_NAME,
		headerName: "service",
		sortable: true,
		width: 1,
	},
	{
		name: ExtendedEventFields.RESOURCE_CLOUD_RESOURCE_NAME,
		headerName: "resource",
		sortable: true,
		width: 3,
	},
];

export const initialDateTimeInterval: DateTimeIntervalType = {
	startDate: undefined,
	endDate: undefined,
};

export const DEFAULT_PER_PAGE = 50;

type AttributeValue = {
	stringValue: string;
};

export type Attribute = {
	key: string;
	value: AttributeValue;
};

type ResourceAttributes = {
	resource: {
		attributes: Attribute[];
	};
};

type LogRecord = {
	timeUnixNano: string;
	observedTimeUnixNano: string;
	eventName: string;
	severityNumber: number;
	severityText: string;
	attributes: Attribute[];
	body: {
		stringValue: string;
	};
};

type ScopeLog = {
	scope: {
		name: string;
		version: string;
	};
	logRecords: LogRecord[];
};

export type ResourceLogType = ResourceAttributes & {
	scopeLogs: ScopeLog[];
};

export type EventsType = {
	resourceLogs: Array<ResourceLogType>;
};
export type EventsResponseType = {
	data: EventsType;
	total: number;
};

export type ProcessedResourceLogType = {
	[ExtendedEventFields.TIME_UNIX_NANO]: string;
	[ExtendedEventFields.EVENT_ID]: string;
	[ExtendedEventFields.EVENT_NAME]: string;
	[ExtendedEventFields.RESOURCE_USER_NAME]: string;
	[ExtendedEventFields.RESOURCE_SERVICE_NAME]: string;
	[ExtendedEventFields.RESOURCE_CLOUD_RESOURCE_ID]: string;
	[ExtendedEventFields.RESOURCE_CLOUD_RESOURCE_NAME]: string;
	[ExtendedEventFields.RESOURCE_CLOUD_RESOURCE_LINK]: string;
} & ResourceLogType;
