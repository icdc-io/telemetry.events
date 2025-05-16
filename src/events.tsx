import { useQueryClient } from "@tanstack/react-query";
import { getAppId } from "container/Api";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import "./App.scss";
import { createJsonData } from "container/Api";
import { useAppSelector } from "container/ReduxActions";
import type { RootState } from "container/compiled-types/src/redux/store";
import { eventsExportPath } from "./AppConstants";
import EventDetails from "./components/EventDetails/EventDetails";
import EventsList from "./components/EventsList";
import {
	DEFAULT_PER_PAGE,
	type ProcessedResourceLogType,
	SortDirection,
} from "./constants/initialData";
import { getEventsList } from "./queries/getEventsList";
import { buildQueryData } from "./utilities/buildQueryData";
import { debounce } from "./utilities/debounce";
import { getFormattedDate } from "./utilities/formatDate";
import { generateAndOpenDownloadLink } from "./utilities/generateAndOpenDownloadLink";

const Events = () => {
	const queryClient = useQueryClient();
	const location = useLocation();

	const user = useAppSelector((state: RootState) => state.host.user);

	useEffect(() => {
		return () => {
			const appId = getAppId(location.pathname);
			queryClient.removeQueries({ queryKey: [appId], exact: false });
		};
	}, []);

	const [search, setSearch] = useState("");

	const [startDate, setStartDate] = useState<Date | null>(null);
	const [endDate, setEndDate] = useState<Date | null>(null);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [isSelectedAll, setIsSelectedAll] = useState<boolean>(false);
	const [selectedEvents, setSelectedEvents] = useState<
		ProcessedResourceLogType[]
	>([]);
	const [direction, setDirection] = useState<SortDirection | null>(null);
	const [column, setColumn] = useState<string | null>(null);
	const [isAwaitFetching, setIsAwaitFetching] = useState<boolean>(false);

	const defaultTimeRange = useMemo(() => {
		const currentDate = new Date();
		const pastDate = new Date(currentDate);
		pastDate.setDate(currentDate.getDate() - 90);

		return {
			current: currentDate.toISOString(),
			past: pastDate.toISOString(),
		};
	}, []);

	const {
		data: events,
		refetch,
		isFetching,
		isError,
	} = getEventsList(
		buildQueryData({
			pageLimit: DEFAULT_PER_PAGE,
			pageOffset: (currentPage - 1) * DEFAULT_PER_PAGE,
			search,
			from: getFormattedDate(startDate, defaultTimeRange.past),
			to: getFormattedDate(endDate, defaultTimeRange.current),
			sortBy: column,
			sortOrder: direction,
		}),
		{
			enabled: false,
		},
	);

	const exportEvents = async () => {
		const data = await createJsonData(
			eventsExportPath(
				getFormattedDate(startDate, defaultTimeRange.past),
				getFormattedDate(endDate, defaultTimeRange.current),
			),
			{
				ids: selectedEvents.map((event) => event.eventId),
			},
		);
		generateAndOpenDownloadLink(data, "events.json");
	};

	useEffect(() => {
		if (
			events?.resourceLogs.length > 0 &&
			events?.resourceLogs.length ===
				events?.resourceLogs.filter((event: ProcessedResourceLogType) =>
					selectedEvents.some((selected) => selected.eventId === event.eventId),
				).length
		) {
			setIsSelectedAll(true);
		} else {
			setIsSelectedAll(false);
		}
	}, [events, selectedEvents]);

	const debouncedRefetch = useCallback(
		debounce(() => {
			setIsAwaitFetching(false);
			refetch();
		}, 1000),
		[refetch],
	);

	useEffect(() => {
		if (search || startDate || endDate) {
			debouncedRefetch();
		} else {
			setIsAwaitFetching(false);
		}
	}, [search, startDate, endDate]);

	useEffect(() => {
		refetch();
	}, [direction, currentPage, user]);

	const handleInputSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
		setIsAwaitFetching(true);
		setSearch(e.target.value);
		setCurrentPage(1);
	};

	const handleSort = (column: string) => {
		setColumn(column);
		setDirection(
			direction === SortDirection.ASCENDING
				? SortDirection.DESCENDING
				: SortDirection.ASCENDING,
		);
	};

	const handleClearFilters = () => {
		setSearch("");
		setStartDate(null);
		setEndDate(null);
		setCurrentPage(1);
	};

	const handleStartAndEndDate =
		(dateField: "startDate" | "endDate") => (date: Date | null) => {
			if (date) {
				setIsAwaitFetching(true);
				if (dateField === "startDate") {
					setStartDate(date);
				} else {
					setEndDate(date);
				}
				setCurrentPage(1);
			}
		};

	return (
		<div className="telemetry_events">
			<Routes>
				<Route
					path={"/"}
					index
					element={
						<EventsList
							search={search}
							handleInputSearch={handleInputSearch}
							direction={direction}
							column={column}
							startDate={startDate}
							endDate={endDate}
							currentPage={currentPage}
							setCurrentPage={setCurrentPage}
							events={events?.resourceLogs}
							refetch={refetch}
							isFetching={isFetching || isAwaitFetching}
							isError={isError}
							handleClearFilters={handleClearFilters}
							isSelectedAll={isSelectedAll}
							setIsSelectedAll={setIsSelectedAll}
							selectedEvents={selectedEvents}
							setSelectedEvents={setSelectedEvents}
							totalCount={events?.total}
							handleSort={handleSort}
							exportEvents={exportEvents}
							handleStartAndEndDate={handleStartAndEndDate}
						/>
					}
				/>
				<Route path={"/:eventId"} element={<EventDetails />} />
				<Route path="*" element={<Navigate to={"/"} replace />} />
			</Routes>
		</div>
	);
};

export default Events;
