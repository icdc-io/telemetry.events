import React from "react";
import PropTypes from "prop-types";
import _ from "lodash";
import { withRouter } from "react-router-dom";
import "./eventDetails.scss";
import ButtonBack from "../general/ButtonBack";
import { Segment, Divider } from "semantic-ui-react";
import { mockJson } from "./mockJson";
const CodeSnippet = React.lazy(() => import("container/CodeSnippet"));

const mockEvent = {
  eventid: "1234567890111111111111111",
  // eventName: "Event Name",
  eventUser: "Event User",
  eventDate: "Event Date",
  eventService: "Event Service",
  eventSourse: "Event Sourse",
};

const EventDetails = ({ t, history }) => {
  // const { event_id } = useParams();

  // const dispatch = useDispatch();

  const cells = [
    { title: "id", value: mockEvent.eventid },
    { title: "user", value: mockEvent.eventUser },
    { title: "date", value: mockEvent.eventDate },
    { title: "service", value: mockEvent.eventService },
    { title: "source", value: mockEvent.eventSourse },
  ];
  const copy = (value) => {
    navigator.clipboard.writeText(value).catch((err) => {
      console.log("Something went wrong", err); // eslint-disable-line no-console
    });
  };

  return (
    <div className="event-details">
      <ButtonBack back={t("back")} path={"/events"} />
      <Segment>
        <h3>Event Name</h3>
        <h5>{t("details")}</h5>
        <div className="event-details-info">
          {cells.map((cell) => (
            <div className="event-details-info-item" key={cell.title}>
              <h4>{t(cell.title)}</h4>
              <p>{cell.value}</p>
            </div>
          ))}
        </div>
        <Divider />
        <h5>{t("eventRecord")}</h5>
        <p>{mockEvent.eventDescription}</p>
        <CodeSnippet title={t("jsonView")} content={JSON.stringify(mockJson, null, 2)} copyFuncion={copy} />
      </Segment>
    </div>
  );
};

EventDetails.propTypes = {
  t: PropTypes.func,
  history: PropTypes.any,
};

export default withRouter(EventDetails);
