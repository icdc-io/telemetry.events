import React, { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "react-datepicker/dist/react-datepicker-cssmodules.css";
import PropTypes from "prop-types";
import { withRouter } from "react-router-dom";
import "./eventsContent.scss";
import { Button, Checkbox, Input, Pagination, Segment, Table } from "semantic-ui-react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEvents } from "../AppActions";
import { eventsListHeaders, initialEventsParams } from "../constants/initialData";
import exportIcon from "../assets/exportIcon.svg";
import external from "../assets/external.svg";
import { formatDateToIso } from "../utils/formatDate";

const EventsContent = ({ t, history }) => {
  window.goToRootRoute = () => history.push("/events");

  const dispatch = useDispatch();

  const events = useSelector((state) => state.EventsStore.events);
  const eventsFetchStatus = useSelector((state) => state.EventsStore.eventsFetchStatus);
  const user = useSelector((state) => state.host.user);
  const lang = useSelector((state) => state.host.lang);

  const [eventsQuery, setEventsQuery] = useState(initialEventsParams);

  const [selectedRows, setSelectedRows] = useState([]);
  const [column, setColumn] = useState(null);

  const vendorDomain = window.location.origin.split(".").slice(-2).join(".");
  const HELP_LINK = `https://docs.${vendorDomain}/${lang}/`; //todo add link
  const DEFAULT_PER_PAGE = 50;

  useEffect(() => {
    const currentDate = new Date();
    const pastDate = new Date(currentDate);
    pastDate.setDate(currentDate.getDate() - 90);

    const formattedCurrentDate = formatDateToIso(currentDate);
    const formattedPastDate = formatDateToIso(pastDate);
    dispatch(
      fetchEvents({
        search: eventsQuery.search,
        pageLimit: DEFAULT_PER_PAGE,
        pageOffset: 0,
        from: formattedPastDate,
        to: formattedCurrentDate,
      })
    );
  }, [dispatch, user]);

  useEffect(() => {
    const currentDate = new Date();
    const pastDate = new Date(currentDate);
    pastDate.setDate(currentDate.getDate() - 90);

    const formattedCurrentDate = formatDateToIso(currentDate);
    const formattedPastDate = formatDateToIso(pastDate);

    const handler = setTimeout(() => {
      if (eventsQuery.search || eventsQuery.startDate || eventsQuery.endDate) {
        dispatch(
          fetchEvents({
            search: eventsQuery.search,
            pageLimit: DEFAULT_PER_PAGE,
            pageOffset: 0,
            from: eventsQuery.startDate ? formatDateToIso(eventsQuery.startDate) : formattedPastDate,
            to: eventsQuery.endDate ? formatDateToIso(eventsQuery.endDate) : formattedCurrentDate,
          })
        );
      }
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [eventsQuery]);

  const displayHeaders = eventsListHeaders.map((item, key) =>
    item.name === "checkbox" ? (
      <Table.HeaderCell
        key={key}
        onClick={() => {
          if (item.sortable) {
            // handleSort(item.name);
          }
        }}
      >
        <Checkbox />
      </Table.HeaderCell>
    ) : (
      <Table.HeaderCell
        key={key}
        sorted={column === item.name ? "ascending" : null}
        onClick={() => {
          if (item.sortable) {
            // handleSort(item.name);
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
      console.log(content);

      if (header.name === "checkbox") {
        content = (
          <div>
            <Checkbox
              defaultChecked={false}
              onChange={(e, data) => {
                if (data.checked) {
                  setSelectedRows([...selectedRows, event]);
                } else {
                  setSelectedRows(selectedRows.filter((e) => e.id !== event.id));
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

      return (
        <Table.Cell key={key} textAlign="left" width={header.width}>
          {content || "—"}
        </Table.Cell>
      );
    });
    return tableRow;
  };

  const displayTableData = events.map((el, key) => <Table.Row key={key}>{tableCells(el)}</Table.Row>);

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
          <div className="mark">{events.length}</div>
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
          <Input
            className="small-input"
            icon="search"
            placeholder={t("searchByKeyword")}
            onChange={(event) => setEventsQuery({ ...eventsQuery, search: event.target.value })}
            value={eventsQuery.search}
          />
          <DatePicker
            className="datetime-picker"
            selectsStart
            selected={eventsQuery.startDate}
            startDate={eventsQuery.startDate}
            endDate={eventsQuery.endDate}
            onChange={(date) => setEventsQuery({ ...eventsQuery, startDate: date })}
            placeholderText="From"
            showTimeSelect
            dateFormat="Pp"
          />
          <DatePicker
            className="datetime-picker"
            selectsEnd
            selected={eventsQuery.endDate}
            endDate={eventsQuery.endDate}
            startDate={eventsQuery.startDate}
            onChange={(date) => setEventsQuery({ ...eventsQuery, endDate: date })}
            placeholderText="To"
            showTimeSelect
            dateFormat="Pp"
          />

          <div className="clear-filters" onClick={() => setEventsQuery(initialEventsParams)}>
            <p>{t("clearFilters")}</p>
          </div>
        </section>
        <div style={{ display: "flex" }}>
          <Button primary className="export-btn" disabled>
            {t("export")} <img src={exportIcon} />
          </Button>
        </div>
      </div>
      <div className="table-container">
        <Table className="events-list-table" selectable={false} sortable>
          <Table.Header>
            <Table.Row>{displayHeaders}</Table.Row>
          </Table.Header>
          <Table.Body>{eventsFetchStatus === "pending" ? <p>loading</p> : events.length === 0 ? eventsNotFound : displayTableData}</Table.Body>
        </Table>
        <Pagination defaultActivePage={1} totalPages={10} size="medium" />
      </div>
    </Segment>
  );
};

EventsContent.propTypes = {
  t: PropTypes.func,
  history: PropTypes.any,
};

export default withRouter(EventsContent);
