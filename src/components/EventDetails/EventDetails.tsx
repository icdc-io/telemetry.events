import CodeSnippet from "container/CodeSnippet";
import ErrorScreen from "container/ErrorScreen";
import Loader from "container/Loader";
import { Segment } from "container/Segment";
import { Separator } from "container/Separator";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import type { Attribute } from "@/constants/initialData";
import ButtonBack from "@/general/buttonBack";
import { getEventDetails as fetchEventDetails } from "@/queries/getEventDetails";
import type { EventDetailsCellProps } from "./EventDetailsCell";
import EventDetailsColumn from "./EventDetailsColumn";

type EventDetailsType = {
	scopeLogs: Array<{
		logRecords: Array<{
			attributes?: Attribute[];
			timeUnixNano: number;
			eventName: string;
			severityText: string;
		}>;
	}>;
	resource: {
		attributes?: Attribute[];
	};
};

type EventDetailsData = {
	firstColumn: EventDetailsCellProps[];
	secondColumn: EventDetailsCellProps[];
	thirdColumn: EventDetailsCellProps[];
};

const EventDetails = () => {
	const { t } = useTranslation();
	const { eventId = "" } = useParams();
	const {
		data: eventDetails,
		isFetching,
		isError,
	} = fetchEventDetails(eventId);

	const getAttributeValue = (
		attributes: Attribute[] | undefined,
		key: string,
	): string | undefined =>
		attributes?.find((attr: Attribute) => attr.key === key)?.value.stringValue;

	const getEventDetailsData = (
		eventDetails: EventDetailsType | undefined,
	): EventDetailsData | null => {
		if (!eventDetails) return null;

		const { scopeLogs, resource } = eventDetails;
		const logRecord = scopeLogs[0].logRecords[0];

		return {
			firstColumn: [
				{
					title: "eventId",
					value: getAttributeValue(logRecord.attributes, "event.id"),
					withCopyButton: true,
				},
				{
					title: "date",
					value: logRecord.timeUnixNano,
					isDate: true,
				},
				{
					title: "service",
					value: getAttributeValue(resource.attributes, "service.name"),
				},
				{
					title: "severity",
					value: logRecord.severityText,
				},
			],
			secondColumn: [
				{
					title: "eventInitiator",
					value: getAttributeValue(logRecord.attributes, "event.user.name"),
					withCopyButton: true,
				},
				{
					title: "resourceOwner",
					value: getAttributeValue(resource.attributes, "user.name"),
					withCopyButton: true,
				},
			],
			thirdColumn: [
				{
					title: "resourceName",
					value: getAttributeValue(resource.attributes, "cloud.resource_name"),
					withCopyButton: true,
				},
				{
					title: "resourceId",
					value: getAttributeValue(resource.attributes, "cloud.resource_id"),
					withCopyButton: true,
					link: getAttributeValue(resource.attributes, "cloud.resource_link"),
				},
			],
		};
	};

	const getContent = () => {
		if (isFetching) return <Loader />;
		if (isError) return <ErrorScreen />;

		const details = getEventDetailsData(eventDetails as EventDetailsType);
		if (!details) return null;

		return (
			<>
				<h3>{eventDetails?.scopeLogs[0].logRecords[0].eventName}</h3>
				<div className="rounded-md border border-gray-200 p-4 mt-4">
					<h4 className="mt-6">{t("eventDetails")}</h4>
					<div className="grid grid-cols-3 gap-4">
						<EventDetailsColumn cells={details.firstColumn} />
						<EventDetailsColumn
							cells={details.secondColumn}
							className="border-l border-gray-200 pl-4"
						/>
						<EventDetailsColumn
							cells={details.thirdColumn}
							className="border-l border-gray-200 pl-4"
						/>
					</div>
				</div>
				<Separator className="mt-4" />
				<h4 className="mt-6">{t("eventRecord")}</h4>
				<div className="api-dialog-snippet-wrapper">
					<CodeSnippet
						title={t("jsonView")}
						language="json"
						content={JSON.stringify(eventDetails, null, 2)}
					/>
				</div>
			</>
		);
	};

	return (
		<div className="event-details">
			<ButtonBack />
			<Segment className="mt-4">{getContent()}</Segment>
		</div>
	);
};

export default EventDetails;
