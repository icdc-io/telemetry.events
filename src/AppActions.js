import * as ActionTypes from "./AppConstants";
import { fetchData } from "container/Api";
import cogoToast from "cogo-toast";
import _ from "lodash";

const notificationOptions = { position: "top-right" };

export const errorNotification = (key) => {
  cogoToast.error(ActionTypes.notificationMessages[localStorage.getItem("icdc-lang") || "en"][key], notificationOptions);
};

export const successNotification = (key) => cogoToast.success(ActionTypes.notificationMessages[localStorage.getItem("icdc-lang") || "en"][key], notificationOptions);

export const infoNotification = (msg) => cogoToast.info(msg, notificationOptions);

export const fetchEvents = ({ search, pageLimit, pageOffset, from, to }) => ({
  type: ActionTypes.EVENTS_FETCH,
  payload: fetchData(ActionTypes.eventsUrl(search, pageLimit, pageOffset, from, to)).then((response) => response),
});
