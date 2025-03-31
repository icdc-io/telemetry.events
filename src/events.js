import React, { useEffect } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { Redirect, Switch, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { EventsStore } from "./AppReducer";
import "./App.scss";

const EventsContent = React.lazy(() => import("./components/eventsContent"));
const EventDetails = React.lazy(() => import("./components/eventDetails"));

const Events = ({ t, store }) => {
  useEffect(() => {
    store.injectReducer("EventsStore", EventsStore);
  }, []);

  return (
    <Provider store={store}>
      <Router basename={process.env.NODE_ENV === "production" ? "/telemetry" : ""}>
        <Switch>
          <Route exact path={"/events"} render={() => <EventsContent t={t} />} />
          {/* <Route exact path={"/events/:event_id"} render={() => <EventDetails t={t} />} /> */}
          <Redirect to={`/`} />
        </Switch>
      </Router>
    </Provider>
  );
};

export default Events;
