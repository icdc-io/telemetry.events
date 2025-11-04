import { Button } from "container/Button";
import { Checkbox } from "container/Checkbox";
import { DateTimePicker } from "container/DateTimePicker";
import ErrorScreen from "container/ErrorScreen";
import { Input } from "container/Input";
import Loader from "container/Loader";
import Paginator from "container/Paginator";
import Popup from "container/Popup";
import { Segment } from "container/Segment";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "container/Table";
import { TitleWithCounter } from "container/TitleWithCounter";
import { FileJson, RefreshCw, SquareArrowOutUpRight } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
	DEFAULT_PER_PAGE,
	ExtendedEventFields,
	eventsListHeaders,
	type ProcessedResourceLogType,
	type SortDirection,
} from "@/constants/initialData";
import {
	formatDateToDateRange,
	formatDateToLocale,
	getDifferentHours,
} from "@/utilities/formatDate";

type EventsListPropsType = {
	search: string;
	direction: SortDirection | null;
	column: string | null;
	startDate: Date | null;
	endDate: Date | null;
	currentPage: number;
	setCurrentPage: (currentPage: number) => void;
	isSelectedAll: boolean;
	setIsSelectedAll: (isSelectedAll: boolean) => void;
	handleInputSearch: (e: React.ChangeEvent<HTMLInputElement>) => void;
	events: ProcessedResourceLogType[];
	refetch: () => void;
	isFetching: boolean;
	isError: boolean;
	handleClearFilters: () => void;
	selectedEvents: ProcessedResourceLogType[];
	setSelectedEvents: (selectedEvents: ProcessedResourceLogType[]) => void;
	totalCount: string;
	handleSort: (column: string) => void;
	exportEvents: () => void;
	handleStartAndEndDate: (
		dateField: "startDate" | "endDate",
	) => (date: Date | null) => void;
};

const EventsList = ({
	search,
	direction,
	column,
	startDate,
	endDate,
	currentPage,
	setCurrentPage,
	handleInputSearch,
	events,
	refetch,
	isFetching,
	isError,
	handleClearFilters,
	isSelectedAll,
	setIsSelectedAll,
	selectedEvents,
	setSelectedEvents,
	totalCount,
	handleSort,
	exportEvents,
	handleStartAndEndDate,
}: EventsListPropsType) => {
	const { t, i18n } = useTranslation();
	const [copiedIdFromEvent, setCopiedIdFromEvent] = useState<string | null>(
		null,
	);

	const handleCopy = (eventId: string, resourceId: string) => {
		navigator.clipboard.writeText(resourceId);
		setCopiedIdFromEvent(eventId);
		setTimeout(() => {
			setCopiedIdFromEvent(null);
		}, 3000);
	};

	if (isError) return <ErrorScreen />;

	const isNoEvents = events?.length === 0;
	const vendorDomain = window.location.origin.split(".").slice(-2).join(".");
	const HELP_LINK = `https://docs.${vendorDomain}/${i18n.language}/telemetry`;

	const displayHeaders = eventsListHeaders.map((header, key) =>
		header.name === "checkbox" ? (
			<TableHead
				key={key}
				className={header.name === "checkbox" ? "text-center" : "text-left"}
			>
				<Checkbox
					disabled={events?.length === 0}
					checked={isSelectedAll}
					onCheckedChange={(checked: boolean) => {
						setIsSelectedAll(checked);
						if (checked) {
							const newEvents = events.filter(
								(event) =>
									!selectedEvents.some(
										(selected) => selected.eventId === event.eventId,
									),
							);
							setSelectedEvents([...selectedEvents, ...newEvents]);
						} else {
							setSelectedEvents(
								selectedEvents.filter(
									(event) =>
										!events?.some(
											(e: ProcessedResourceLogType) =>
												e.eventId === event.eventId,
										),
								),
							);
						}
					}}
				/>
			</TableHead>
		) : (
			<TableHead
				key={key}
				sorted={column === header.name ? direction : null}
				onSort={
					header.sortable
						? () => {
								if (header.sortable && !isNoEvents) {
									handleSort(header.name);
								}
							}
						: undefined
				}
			>
				{t(header.headerName)}
			</TableHead>
		),
	);

	const tableCells = (event: ProcessedResourceLogType) => {
		return eventsListHeaders.map((header) => {
			let content: string | React.ReactNode =
				event[header.name as keyof ProcessedResourceLogType]?.toString();
			const isSelected = selectedEvents.some(
				(selected) => selected.eventId === event.eventId,
			);

			if (header.name === "timeUnixNano") {
				const { diffHours } = getDifferentHours(event.timeUnixNano);
				const timeRange = formatDateToDateRange(
					event.timeUnixNano,
					i18n.language,
				);
				const localeDate = formatDateToLocale(
					event.timeUnixNano,
					i18n.language,
				);

				content =
					diffHours < 24 ? (
						<Popup content={localeDate}>
							<p>{t(timeRange)}</p>
						</Popup>
					) : (
						timeRange
					);
			}

			if (header.name === "checkbox") {
				content = (
					<Checkbox
						checked={isSelected}
						onCheckedChange={(checked: boolean) => {
							if (checked) {
								setSelectedEvents([...selectedEvents, event]);
							} else {
								setSelectedEvents(
									selectedEvents.filter((e) => e.eventId !== event.eventId),
								);
							}
						}}
					/>
				);
			}

			if (header.name === "eventName") {
				content = (
					<Link to={`/telemetry/events/${event.eventId}`} className="name-cell">
						{content}
					</Link>
				);
			}

			if (header.name === ExtendedEventFields.RESOURCE_CLOUD_RESOURCE_NAME) {
				const resourceId =
					event[ExtendedEventFields.RESOURCE_CLOUD_RESOURCE_ID];

				const resourceLink =
					event[ExtendedEventFields.RESOURCE_CLOUD_RESOURCE_LINK];

				content = content ? (
					<div className="flex items-center justify-between gap-2">
						{resourceLink ? (
							<a href={resourceLink} target="_blank" rel="noreferrer">
								{content}
							</a>
						) : (
							content
						)}
						<Popup content={resourceId}>
							{/** biome-ignore lint/a11y/noStaticElementInteractions: button is not static */}
							<div
								className="cursor-pointer bg-gray-100 p-1 rounded-md"
								onClick={() =>
									handleCopy(event[ExtendedEventFields.EVENT_ID], resourceId)
								}
							>
								{copiedIdFromEvent === event[ExtendedEventFields.EVENT_ID]
									? t("copied")
									: t("copyId")}
							</div>
						</Popup>
					</div>
				) : (
					"—"
				);
			}

			return (
				<TableCell
					key={header.name}
					className={header.name === "checkbox" ? "text-center" : "text-left"}
					width={header.width}
				>
					{content || "—"}
				</TableCell>
			);
		});
	};

	const eventsList = events?.map(
		(event: ProcessedResourceLogType, index: number) => {
			const isSelected = selectedEvents.some(
				(selected) => selected.eventId === event.eventId,
			);
			return (
				<TableRow
					key={index}
					className={`${isSelected ? "bg-muted/50" : ""} h-[40px]`}
				>
					{tableCells(event)}
				</TableRow>
			);
		},
	);

	const eventsNotFound = (
		<TableRow className="hover:bg-transparent">
			<TableCell colSpan="8">
				<div className="flex items-center justify-center">
					<p className="text-center text-lg p-4">{t("noEvents")}</p>
				</div>
			</TableCell>
		</TableRow>
	);

	return (
		<Segment>
			<TitleWithCounter title={t("events")} counter={totalCount} />
			<div className="flex gap-1">
				<p className="color--grey text-[16px]">{t("eventsDescription")}</p>
				<a
					href={HELP_LINK}
					target="_blank"
					rel="noreferrer"
					className="flex items-center gap-1"
				>
					{t("learnMore")} <SquareArrowOutUpRight color="#2185d0" size={16} />
				</a>
			</div>
			<div className="events-action__container flex justify-between items-center flex-wrap gap-2">
				<section className="flex gap-2">
					<Input
						placeholder={t("searchByKeyword")}
						value={search}
						variant="search"
						onChange={handleInputSearch}
					/>
					<DateTimePicker
						value={startDate}
						onChange={handleStartAndEndDate("startDate")}
						className="w-[280px]"
						placeholder={t("from")}
					/>
					<DateTimePicker
						value={endDate}
						onChange={handleStartAndEndDate("endDate")}
						className="w-[280px]"
						placeholder={t("to")}
					/>
					{/** biome-ignore lint/a11y/noStaticElementInteractions: button is not static */}
					<div
						className="cursor-pointer color--primary flex items-center"
						onClick={handleClearFilters}
					>
						<p>{t("clearFilters")}</p>
					</div>
				</section>
				<div className="flex items-center gap-2">
					<Button
						variant="outline"
						className="p-2 color--primary"
						onClick={() => refetch()}
					>
						<RefreshCw size={20} />
					</Button>
					{isNoEvents || isFetching ? (
						<Popup content={t("noEventsToExport")}>
							<div>
								<Button disabled>
									{t("export")} <FileJson size={20} className="ml-2" />
								</Button>
							</div>
						</Popup>
					) : (
						<Button onClick={exportEvents}>
							{`${t("export")} ${selectedEvents.length > 0 ? selectedEvents.length : t("all")}`}
							<FileJson size={20} className="ml-2" />
						</Button>
					)}
				</div>
			</div>

			{isFetching ? (
				<Loader />
			) : (
				<>
					<Table>
						<TableHeader>
							<TableRow>{displayHeaders}</TableRow>
						</TableHeader>
						<TableBody>{isNoEvents ? eventsNotFound : eventsList}</TableBody>
					</Table>
					<div className="flex justify-between items-center mt-4">
						{!isNoEvents && (
							<p className="color--grey w-full">
								{selectedEvents.length} {t("of")} {totalCount}{" "}
								{t("rowsSelected")}
							</p>
						)}
						<Paginator
							currentPage={currentPage}
							totalPages={Math.ceil(Number(totalCount) / DEFAULT_PER_PAGE)}
							onPageChange={setCurrentPage}
							containerClassName="flex justify-end "
						/>
					</div>
				</>
			)}
		</Segment>
	);
};

export default EventsList;
