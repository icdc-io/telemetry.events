import React from "react";
import PropTypes from "prop-types";
import _ from "lodash";
import { withRouter } from "react-router-dom";
import "./eventDetails.scss";

const EventDetails = ({ t, history }) => {
  // const { event_id } = useParams();

  // const dispatch = useDispatch();

  return (
    <div className="event-details">
      <h1>Event Details</h1>
    </div>
  );
};

EventDetails.propTypes = {
  t: PropTypes.func,
  history: PropTypes.any,
};

export default withRouter(EventDetails);
