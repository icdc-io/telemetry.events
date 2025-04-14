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

export const eventsListHeaders: EventsListHeadersType[] = [
	{ name: "checkbox", headerName: "", sortable: false, width: 1 },
	{ name: "eventName", headerName: "name", sortable: true, width: 3 },
	{ name: "timeUnixNano", headerName: "date", sortable: true, width: 3 },
	{ name: "resource.user.name", headerName: "user", sortable: true, width: 2 },
	{
		name: "resource.service.name",
		headerName: "service",
		sortable: true,
		width: 1,
	},
	{
		name: "resource.cloud.resource_id",
		headerName: "resource",
		sortable: true,
		width: 2,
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
export enum ExtendedEventFields {
	TIME_UNIX_NANO = "timeUnixNano",
	EVENT_ID = "eventId",
	EVENT_NAME = "eventName",
	RESOURCE_USER_NAME = "resource.user.name",
	RESOURCE_SERVICE_NAME = "resource.service.name",
	RESOURCE_CLOUD_RESOURCE_ID = "resource.cloud.resource_id",
}
export type ProcessedResourceLogType = {
	[ExtendedEventFields.TIME_UNIX_NANO]: string;
	[ExtendedEventFields.EVENT_ID]: string;
	[ExtendedEventFields.EVENT_NAME]: string;
	[ExtendedEventFields.RESOURCE_USER_NAME]: string;
	[ExtendedEventFields.RESOURCE_SERVICE_NAME]: string;
	[ExtendedEventFields.RESOURCE_CLOUD_RESOURCE_ID]: string;
} & ResourceLogType;
