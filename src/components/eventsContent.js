import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "react-datepicker/dist/react-datepicker-cssmodules.css";
import PropTypes from "prop-types";
import { withRouter, Link } from "react-router-dom";
import "./eventsContent.scss";
import { Button, Checkbox, Input, Loader, Pagination, Segment, Table } from "semantic-ui-react";
import { useDispatch, useSelector } from "react-redux";
import { selectEvents } from "../AppActions";
import { eventsListHeaders } from "../constants/initialData";
import exportIcon from "../assets/exportIcon.svg";
import external from "../assets/external.svg";
import { DEFAULT_PER_PAGE } from "../events";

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
}) => {
  window.goToRootRoute = () => history.push("/events");

  const dispatch = useDispatch();

  const events = useSelector((state) => state.EventsStore.events);
  const eventsTotalCount = useSelector((state) => state.EventsStore.eventsTotalCount);
  const eventsFetchStatus = useSelector((state) => state.EventsStore.eventsFetchStatus);
  const lang = useSelector((state) => state.host.lang);
  const selectedEvents = useSelector((state) => state.EventsStore.selectedEvents);

  const vendorDomain = window.location.origin.split(".").slice(-2).join(".");
  const HELP_LINK = `https://docs.${vendorDomain}/${lang}/`; //todo add link

  const displayHeaders = eventsListHeaders.map((item, key) =>
    item.name === "checkbox" ? (
      <Table.HeaderCell
        key={key}
        textAlign={item.name === "checkbox" ? "center" : "left"}
      >
        <Checkbox
          checked={isSelectedAll}
          onChange={(e, data) => {
            setIsSelectedAll(data.checked);
            if (data.checked) {
              dispatch(selectEvents(events));
            } else {
              dispatch(selectEvents([]));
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

      if (header.name === "checkbox") {
        content = (
          <div>
            <Checkbox
              checked={selectedEvents.includes(event)}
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

      if (header.name === "timestamp") {
        const timestamp = event.timestamp;
        const milliseconds = timestamp / 1000000;
        const date = new Date(milliseconds);
        content = date.toLocaleString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        });
      }

      if (header.name === "eventName") {
        content = (
          <Link to={`/events/${event.eventId}`} className="name-cell">
            {content}
          </Link>
        );
      }

      return (
        <Table.Cell key={key} textAlign={header.name !== "checkbox" ? "left" : "center"} width={header.width} >
          {content || "—"}
        </Table.Cell>
      );
    });
    return tableRow;
  };

  const displayTableData = events.map((el, key) => (
    <Table.Row key={key} className={selectedEvents.includes(el) ? "selected" : ""}>
      {tableCells(el)}
    </Table.Row>
  ));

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
            placeholderText="From"
            showTimeSelect
            dateFormat="Pp"
          />
          <DatePicker
            className="datetime-picker"
            selectsEnd
            selected={dateTimeInterval.endDate}
            endDate={dateTimeInterval.endDate}
            startDate={dateTimeInterval.startDate}
            onChange={(date) => setDateTimeInterval({ ...dateTimeInterval, endDate: date })}
            placeholderText="To"
            showTimeSelect
            dateFormat="Pp"
          />

          <div className="clear-filters" onClick={clearFilters}>
            <p>{t("clearFilters")}</p>
          </div>
        </section>
        <div style={{ display: "flex" }}>
          <Button primary className="export-btn" disabled={selectedEvents.length === 0}>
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
          {eventsTotalCount > DEFAULT_PER_PAGE && (
            <Pagination
              activePage={currentPage}
              size="tiny"
              onPageChange={handlePaginationChange}
              totalPages={Math.ceil(eventsTotalCount / DEFAULT_PER_PAGE)}
            />
          )}
        </div>
      )}
    </Segment>
  );
};

EventsContent.propTypes = {
  t: PropTypes.func,
  history: PropTypes.any,
};

export default withRouter(EventsContent);
