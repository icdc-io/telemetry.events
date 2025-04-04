import React, { useEffect } from "react";
import PropTypes from "prop-types";
import _ from "lodash";
import { withRouter, useParams } from "react-router-dom";
import "./eventDetails.scss";
import ButtonBack from "../general/ButtonBack";
import { Segment, Divider, Loader } from "semantic-ui-react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEvent } from "../AppActions";
import { formatDateToLocale } from "../utils/formatDate";
const CodeSnippet = React.lazy(() => import("container/CodeSnippet"));

const EventDetails = ({ t, history }) => {
  const { event_id } = useParams();

  const dispatch = useDispatch();

  window.goToRootRoute = () => history.push("/events");

  const event = useSelector((state) => state.EventsStore.currentEvent);
  const eventFetchStatus = useSelector((state) => state.EventsStore.eventFetchStatus);
  const lang = useSelector((state) => state.host.lang);

  useEffect(() => {
    dispatch(fetchEvent(event_id));
  }, [dispatch, event_id]);

  const cells = [
    { title: "id", value: event?.scopeLogs[0].logRecords[0].attributes?.find((attr) => attr.key === "event.id")?.value.stringValue },
    { title: "date", value: event?.scopeLogs[0].logRecords[0].timeUnixNano },
    { title: "service", value: event?.resource.attributes?.find((attr) => attr.key === "service.name")?.value.stringValue },
    { title: "user", value: event?.resource.attributes?.find((attr) => attr.key === "user.name")?.value.stringValue },
    { title: "resource", value: event?.resource.attributes?.find((attr) => attr.key === "cloud.resource_id")?.value.stringValue },
  ];
  const copy = (value) => {
    navigator.clipboard.writeText(value).catch((err) => {
      console.log("Something went wrong", err); // eslint-disable-line no-console
    });
  };

  return (
    <div className="event-details">
      <ButtonBack back={t("back")} path={"/events"} />
      {eventFetchStatus === "pending" ? (
        <div className="loader-wrapper">
          <Loader active inline="centered" />
        </div>
      ) : (
        <Segment>
          <h3>{event?.scopeLogs[0].logRecords[0].eventName}</h3>
          <h5>{t("details")}</h5>
          <div className="event-details-info">
            {cells.map((cell) => (
              <div className="event-details-info-item" key={cell.title}>
                <h4>{t(cell.title)}</h4>
                <p>{cell.title === "date" ? formatDateToLocale(cell.value, lang) : cell.value || "-"}</p>
              </div>
            ))}
          </div>
          <Divider />
          <h4 className="event-details-info-title">{t("eventRecord")}</h4>
          <CodeSnippet title={t("jsonView")} content={JSON.stringify(event, null, 2)} copyFuncion={copy} copyMessage={t("copied")} />
        </Segment>
      )}
    </div>
  );
};

EventDetails.propTypes = {
  t: PropTypes.func,
  history: PropTypes.any,
};

export default withRouter(EventDetails);
