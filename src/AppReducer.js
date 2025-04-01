/* eslint camelcase: 0 */
import * as ActionTypes from "./AppConstants";
import Immutable from "seamless-immutable";

// eslint-disable-next-line new-cap
const initialState = Immutable({
  events: [],
  selectedEvents: [],
  eventsTotalCount: 0,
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
        events: action.payload.data.resourceLogs.map((el) => ({
          ...el,
          timestamp: el.scopeLogs[0].logRecords[0].timeUnixNano,
          eventName: el.scopeLogs[0].logRecords[0].eventName + "Temp name",
          userName: el.scopeLogs[0].logRecords[0].attributes?.find((attr) => attr.key === "user_name")?.value.stringValue,
          eventId: el.scopeLogs[0].logRecords[0].timeUnixNano, //!temp
        })),
        eventsFetchStatus: "fulfilled",
      });

    case ActionTypes.EVENTS_TOTAL_COUNT: {
      return Immutable.merge(state, {
        eventsTotalCount: action.payload,
      });
    }

    case ActionTypes.SELECT_EVENTS: {
      return Immutable.merge(state, {
        selectedEvents: action.payload,
      });
    }

    default:
      return state;
  }
};
