import type { Attribute } from "@/constants/initialData";
import ButtonBack from "@/general/buttonBack";
import { getEventDetails } from "@/queries/getEventDetails";
import { formatDateToLocale } from "@/utilities/formatDate";
import CodeSnippet from "container/CodeSnippet";
import CopyButton from "container/CopyButton";
import ErrorScreen from "container/ErrorScreen";
import Loader from "container/Loader";
import { Segment } from "container/Segment";
import { Separator } from "container/Separator";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";

const EventDetails = () => {
	const { t, i18n } = useTranslation();

	const { eventId = "" } = useParams();
	const { data: eventDetails, isFetching, isError } = getEventDetails(eventId);

	const firstColumn = [
		{
			title: "eventId",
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
			title: "severity",
			value: eventDetails?.scopeLogs[0].logRecords[0].severityText,
		},
	];

	const secondColumn = [
		{
			title: "eventInitiator",
			value: eventDetails?.scopeLogs[0].logRecords[0].attributes?.find(
				(attr: Attribute) => attr.key === "event.user.name",
			)?.value.stringValue,
		},
		{
			title: "resourceOwner",
			value: eventDetails?.resource.attributes?.find(
				(attr: Attribute) => attr.key === "user.name",
			)?.value.stringValue,
		},
	];

	const thirdColumn = [
		{
			title: "resourceName",
			value: eventDetails?.resource.attributes?.find(
				(attr: Attribute) => attr.key === "cloud.resource_name",
			)?.value.stringValue,
		},
		{
			title: "resourceId",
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
				<div className="rounded-md border border-gray-200 p-4 mt-4">
					<h4 className="mt-6">{t("details")}</h4>
					<div className="grid grid-cols-3 gap-4">
						<div>
							{firstColumn.map((cell) => (
								<div key={cell.title} className="mt-4">
									<h4>{t(cell.title)}</h4>
									{cell.title === "eventId" ? (
										<div className="flex items-center gap-2">
											<p className="mt-2 text-gray-500">{cell.value || "—"}</p>
											{cell.value && (
												<div className="bg-gray-100 p-1 rounded-md flex items-center justify-center">
													<CopyButton content={cell.value} />
												</div>
											)}
										</div>
									) : (
										<p className="mt-2 text-gray-500">
											{cell.title === "date"
												? formatDateToLocale(cell.value, i18n.language)
												: cell.value || "—"}
										</p>
									)}
								</div>
							))}
						</div>
						<div className="border-l border-gray-200 pl-4">
							{secondColumn.map((cell) => (
								<div key={cell.title} className="mt-4">
									<h4>{t(cell.title)}</h4>
									<div className="flex items-center gap-2">
										<p className="mt-2 text-gray-500">{cell.value || "—"}</p>
										{cell.value && (
											<div className="bg-gray-100 p-1 rounded-md flex items-center justify-center">
												<CopyButton content={cell.value} />
											</div>
										)}
									</div>
								</div>
							))}
						</div>
						<div className="border-l border-gray-200 pl-4">
							{thirdColumn.map((cell) => (
								<div key={cell.title} className="mt-4">
									<h4>{t(cell.title)}</h4>
									<div className="flex items-center gap-2">
										{cell.title === "resourceId" && cell.value ? (
											<Link to={""} className="mt-2">
												{cell.value}
											</Link>
										) : (
											<p className="mt-2 text-gray-500">{cell.value || "—"}</p>
										)}
										{cell.value && (
											<div className="bg-gray-100 p-1 rounded-md flex items-center justify-center">
												<CopyButton content={cell.value} />
											</div>
										)}
									</div>
								</div>
							))}
						</div>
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
