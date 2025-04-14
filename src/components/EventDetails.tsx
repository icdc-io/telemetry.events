import type { Attribute } from "@/constants/initialData";
import ButtonBack from "@/general/buttonBack";
import { getEventDetails } from "@/queries/getEventDetails";
import { formatDateToLocale } from "@/utilities/formatDate";
import CodeSnippet from "container/CodeSnippet";
import ErrorScreen from "container/ErrorScreen";
import Loader from "container/Loader";
import { Segment } from "container/Segment";
import { Separator } from "container/Separator";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

const EventDetails = () => {
	const { t, i18n } = useTranslation();

	const { eventId = "" } = useParams();
	const { data: eventDetails, isFetching, isError } = getEventDetails(eventId);

	const cells = [
		{
			title: "id",
			value: eventDetails?.scopeLogs[0].logRecords[0].attributes?.find(
				(attr: Attribute) => attr.key === "event.id",
			)?.value.stringValue,
		},
		{
			title: "date",
			value: eventDetails?.scopeLogs[0].logRecords[0].timeUnixNano,
		},
		{
			title: "service",
			value: eventDetails?.resource.attributes?.find(
				(attr: Attribute) => attr.key === "service.name",
			)?.value.stringValue,
		},
		{
			title: "user",
			value: eventDetails?.resource.attributes?.find(
				(attr: Attribute) => attr.key === "user.name",
			)?.value.stringValue,
		},
		{
			title: "resource",
			value: eventDetails?.resource.attributes?.find(
				(attr: Attribute) => attr.key === "cloud.resource_id",
			)?.value.stringValue,
		},
	];

	const getContent = () => {
		if (isFetching) return <Loader />;

		if (isError) return <ErrorScreen />;

		return (
			<>
				<h3>{eventDetails?.scopeLogs[0].logRecords[0].eventName}</h3>
				<h4 className="mt-6">{t("details")}</h4>
				<div className="grid grid-cols-3 gap-4 max-w-4xl mt-4">
					{cells.map((cell) => (
						<div key={cell.title}>
							<h4>{t(cell.title)}</h4>
							<p className="mt-2">
								{cell.title === "date"
									? formatDateToLocale(cell.value, i18n.language)
									: cell.value || "-"}
							</p>
						</div>
					))}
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
