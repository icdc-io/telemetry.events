import React, { useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "react-datepicker/dist/react-datepicker-cssmodules.css";
import PropTypes from "prop-types";
import { withRouter, Link } from "react-router-dom";
import "./eventsContent.scss";
import { Button, Checkbox, Icon, Input, Loader, Pagination, Popup, Segment, Table } from "semantic-ui-react";
import { useDispatch, useSelector } from "react-redux";
import { selectEvents, removeSelectedEvents, fetchEvents } from "../AppActions";
import { eventsListHeaders } from "../constants/initialData";
import exportIcon from "../assets/exportIcon.svg";
import external from "../assets/external.svg";
import { DEFAULT_PER_PAGE } from "../events";
import * as ActionTypes from "../AppConstants";
import { createData } from "container/Api";
import { formatDateToDateRange, formatDateToLocale, getDifferentHours } from "../utils/formatDate";
import { buildExportQueryData } from "../utils/buildQueryData";

const EventsContent = ({
  t,
  history,
  handlePaginationChange,
  handleInputSearch,
  clearFilters,
  dateTimeInterval,
  setDateTimeInterval,
  isSelectedAll,
  setIsSelectedAll,
  currentPage,
  search,
  column,
  direction,
  handleSort,
  getQueryParams,
}) => {
  window.goToRootRoute = () => history.push("/events");

  const dispatch = useDispatch();

  const events = useSelector((state) => state.EventsStore.events);
  const eventsTotalCount = useSelector((state) => state.EventsStore.eventsTotalCount);
  const eventsFetchStatus = useSelector((state) => state.EventsStore.eventsFetchStatus);
  const lang = useSelector((state) => state.host.lang);
  const selectedEvents = useSelector((state) => state.EventsStore.selectedEvents);

  const vendorDomain = window.location.origin.split(".").slice(-2).join(".");
  const HELP_LINK = `https://docs.${vendorDomain}/${lang}/telemetry`;

  useEffect(() => {
    if (events.length > 0 && events.length === events.filter((event) => selectedEvents.some((selected) => selected.eventId === event.eventId)).length) {
      setIsSelectedAll(true);
    } else {
      setIsSelectedAll(false);
    }
  }, [events, selectedEvents]);

  const exportEvents = async () => {
    const data = await createData(ActionTypes.eventsExportUrl(buildExportQueryData(dateTimeInterval)), { ids: selectedEvents.map((event) => event.eventId) });
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "events.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const displayHeaders = eventsListHeaders.map((item, key) =>
    item.name === "checkbox" ? (
      <Table.HeaderCell key={key} textAlign={item.name === "checkbox" ? "center" : "left"}>
        <Checkbox
          disabled={events.length === 0}
          checked={isSelectedAll}
          onChange={(e, data) => {
            setIsSelectedAll(data.checked);
            if (data.checked) {
              dispatch(selectEvents(events));
            } else {
              dispatch(removeSelectedEvents(events));
            }
          }}
        />
      </Table.HeaderCell>
    ) : (
      <Table.HeaderCell
        key={key}
        sorted={column === item.name ? direction : null}
        onClick={() => {
          if (item.sortable) {
            handleSort(item.name);
          }
        }}
      >
        {t(item.headerName)}
      </Table.HeaderCell>
    )
  );

  const tableCells = (event) => {
    const tableRow = eventsListHeaders.map((header, key) => {
      let content = event[header.name];
      const isSelected = selectedEvents.some((selected) => selected.eventId === event.eventId);
      if (header.name === "checkbox") {
        content = (
          <div>
            <Checkbox
              checked={isSelected}
              onChange={(e, data) => {
                if (data.checked) {
                  dispatch(selectEvents([...selectedEvents, event]));
                } else {
                  dispatch(selectEvents(selectedEvents.filter((e) => e.eventId !== event.eventId)));
                }
              }}
            />
          </div>
        );
      }

      if (header.name === "timeUnixNano") {
        const { diffHours } = getDifferentHours(event.timeUnixNano);
        const timeRange = formatDateToDateRange(event.timeUnixNano, t, lang);
        const localeDate = formatDateToLocale(event.timeUnixNano, lang);

        content = diffHours < 24 ? <Popup content={localeDate} trigger={<p>{timeRange}</p>} inverted /> : timeRange;
      }

      if (header.name === "eventName") {
        content = (
          <Link to={`/events/${event.eventId}`} className="name-cell">
            {content}
          </Link>
        );
      }

      return (
        <Table.Cell key={key} textAlign={header.name !== "checkbox" ? "left" : "center"} width={header.width}>
          {content || "—"}
        </Table.Cell>
      );
    });
    return tableRow;
  };

  const displayTableData = events.map((el, key) => {
    const isSelected = selectedEvents.some((selected) => selected.eventId === el.eventId);
    return (
      <Table.Row key={key} className={isSelected ? "selected" : ""}>
        {tableCells(el)}
      </Table.Row>
    );
  });

  const eventsNotFound = (
    <Table.Row className="events-not-found">
      <Table.Cell colSpan="8">
        <div className="events-not-found-item">
          <p>{t("no_events_found")}</p>
        </div>
      </Table.Cell>
    </Table.Row>
  );

  return (
    <Segment className="events">
      <div className="events-header">
        <div className="events-header-item">
          <h2>{t("events")}</h2>
          <div className="mark">{eventsTotalCount}</div>
        </div>
        <p>
          {t("eventsDescript")}{" "}
          <a href={HELP_LINK} target="_blank" rel="noreferrer">
            {t("learnMore")} <img src={external} alt="External link" />
          </a>
        </p>
      </div>
      <div className="events-actions">
        <section>
          <Input className="small-input" icon="search" placeholder={t("searchByKeyword")} onChange={handleInputSearch} value={search} />
          <DatePicker
            className="datetime-picker"
            selectsStart
            selected={dateTimeInterval.startDate}
            startDate={dateTimeInterval.startDate}
            endDate={dateTimeInterval.endDate}
            onChange={(date) => setDateTimeInterval({ ...dateTimeInterval, startDate: date })}
            placeholderText={t("from")}
            showTimeSelect
            timeIntervals={5}
            dateFormat="MM/dd/yyyy HH:mm"
            timeFormat="HH:mm"
          />
          <DatePicker
            className="datetime-picker"
            selectsEnd
            selected={dateTimeInterval.endDate}
            endDate={dateTimeInterval.endDate}
            startDate={dateTimeInterval.startDate}
            onChange={(date) => setDateTimeInterval({ ...dateTimeInterval, endDate: date })}
            placeholderText={t("to")}
            showTimeSelect
            timeIntervals={5}
            dateFormat="MM/dd/yyyy HH:mm"
            timeFormat="HH:mm"
          />

          <div className="clear-filters" onClick={clearFilters}>
            <p>{t("clearFilters")}</p>
          </div>
        </section>
        <div style={{ display: "flex" }}>
          <Button icon basic color="blue" disabled={eventsFetchStatus === "pending"} onClick={() => {
            dispatch(fetchEvents(getQueryParams()));
          }}>
            <Icon name="refresh" size="large" />
          </Button>
          <Button primary className="export-btn" onClick={exportEvents}>
            {t("export")} <img src={exportIcon} />
          </Button>
        </div>
      </div>
      {eventsFetchStatus === "pending" ? (
        <div className="loader-wrapper">
          <Loader active inline="centered" />
        </div>
      ) : (
        <div className="table-container">
          <Table className="events-list-table" selectable={false} sortable>
            <Table.Header>
              <Table.Row>{displayHeaders}</Table.Row>
            </Table.Header>
            <Table.Body>{events.length === 0 ? eventsNotFound : displayTableData}</Table.Body>
          </Table>
          <div className="table-footer">
            <div className="table-footer-item">
              <p>
                {selectedEvents.length} {t("of")} {eventsTotalCount} {t("rowsSelected")}
              </p>
            </div>
            {eventsTotalCount > DEFAULT_PER_PAGE && (
              <Pagination
                activePage={currentPage}
                size="tiny"
                onPageChange={handlePaginationChange}
                totalPages={Math.ceil(eventsTotalCount / DEFAULT_PER_PAGE)}
              />
            )}
          </div>
        </div>
      )}
    </Segment>
  );
};

EventsContent.propTypes = {
  t: PropTypes.func,
  history: PropTypes.any,
  handlePaginationChange: PropTypes.func,
  handleInputSearch: PropTypes.func,
  clearFilters: PropTypes.func,
  dateTimeInterval: PropTypes.object,
  setDateTimeInterval: PropTypes.func,
  isSelectedAll: PropTypes.bool,
  setIsSelectedAll: PropTypes.func,
  currentPage: PropTypes.number,
  search: PropTypes.string,
  column: PropTypes.string,
  direction: PropTypes.string,
  handleSort: PropTypes.func,
};

export default withRouter(EventsContent);
