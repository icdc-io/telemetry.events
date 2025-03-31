/* eslint camelcase: 0 */
import * as ActionTypes from "./AppConstants";
import Immutable from "seamless-immutable";
import _ from "lodash";
// eslint-disable-next-line new-cap
const initialState = Immutable({
  events: [],
  eventsFetchStatus: "",

});

export const EventsStore = (state = initialState, action) => {
  switch (action.type) {
    case `${ActionTypes.EVENTS_FETCH}_PENDING`:
      return state.set("eventsFetchStatus", "pending");
    case `${ActionTypes.EVENTS_FETCH}_REJECTED`:
      return state.set("eventsFetchStatus", "rejected");
    case `${ActionTypes.EVENTS_FETCH}_FULFILLED`:
      return Immutable.merge(state, {
        events: action.payload.resourceLogs.map((el) => ({
          ...el,
          timestamp: el.scopeLogs[0].logRecords[0].timeUnixNano,
        })),
        eventsFetchStatus: "fulfilled",
      });

    default:
      return state;
  }
};
