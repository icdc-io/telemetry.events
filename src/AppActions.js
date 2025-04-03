import * as ActionTypes from "./AppConstants";
import { fetchDataWithHeaders, createData } from "container/Api";
import cogoToast from "cogo-toast";
import _ from "lodash";

const notificationOptions = { position: "top-right" };

export const errorNotification = (key) => {
  cogoToast.error(ActionTypes.notificationMessages[localStorage.getItem("icdc-lang") || "en"][key], notificationOptions);
};

export const successNotification = (key) =>
  cogoToast.success(ActionTypes.notificationMessages[localStorage.getItem("icdc-lang") || "en"][key], notificationOptions);

export const infoNotification = (msg) => cogoToast.info(msg, notificationOptions);

export const fetchEventsDataAction = (queryData) => ({
  type: ActionTypes.EVENTS_FETCH,
  payload: fetchDataWithHeaders(ActionTypes.eventsUrl(queryData)),
});

const setEventsTotalCount = (payload) => ({
  type: ActionTypes.EVENTS_TOTAL_COUNT,
  payload,
});

export const fetchEvents = (queryData) => (dispatch) => {
  dispatch({ type: `${ActionTypes.EVENTS_FETCH}_PENDING` });
  const response = dispatch(fetchEventsDataAction(queryData));

  response
    .then((result) => {
      dispatch(setEventsTotalCount(result.value.headers["x-total-count"]));
    })
    .catch((error) => errorNotification(error.response?.statusText));
};

export const selectEvents = (events) => ({
  type: ActionTypes.SELECT_EVENTS,
  payload: events,
});

export const removeSelectedEvents = (events) => ({
  type: ActionTypes.REMOVE_SELECTED_EVENTS,
  payload: events,
});

const fetchEventDataAction = (id) => ({
  type: ActionTypes.EVENT_FETCH,
  payload: fetchDataWithHeaders(ActionTypes.eventUrl(id)),
});

export const fetchEvent = (id) => (dispatch) => {
  dispatch({ type: `${ActionTypes.EVENT_FETCH}_PENDING` });
  const response = dispatch(fetchEventDataAction(id));

  response.catch((error) => errorNotification(error.response?.statusText));
};

export const exportEvents = (payload) => ({
  type: "ActionTypes.EXPORT_EVENTS",
  payload: createData(ActionTypes.eventsExportUrl(payload)),
});
