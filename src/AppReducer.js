/* eslint camelcase: 0 */
import * as ActionTypes from "./AppConstants";
import Immutable from "seamless-immutable";

// eslint-disable-next-line new-cap
const initialState = Immutable({
  events: [],
  currentEvent: null,
  eventFetchStatus: "",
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
          timeUnixNano: el.scopeLogs[0].logRecords[0].timeUnixNano,
          eventName: el.scopeLogs[0].logRecords[0].eventName,
          "attributes.event.user.name": el.scopeLogs[0].logRecords[0].attributes?.find((attr) => attr.key === "event.user.name")?.value.stringValue,
          eventId: el.scopeLogs[0].logRecords[0].attributes?.find((attr) => attr.key === "event.id")?.value.stringValue,
          "resource.service.name": el.resource.attributes?.find((attr) => attr.key === "service.name")?.value.stringValue,
          "resource.cloud.resource_id": el.resource.attributes?.find((attr) => attr.key === "cloud.resource_id")?.value.stringValue,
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

    case ActionTypes.REMOVE_SELECTED_EVENTS: {
      return Immutable.merge(state, {
        selectedEvents: state.selectedEvents.filter((event) => !action.payload.some((selectedEvent) => selectedEvent.eventId === event.eventId)),
      });
    }

    case `${ActionTypes.EVENT_FETCH}_PENDING`:
      return state.set("eventFetchStatus", "pending");
    case `${ActionTypes.EVENT_FETCH}_REJECTED`:
      return state.set("eventFetchStatus", "rejected");
    case `${ActionTypes.EVENT_FETCH}_FULFILLED`:
      return Immutable.merge(state, {
        currentEvent: action.payload.data.resourceLogs[0],
        eventFetchStatus: "fulfilled",
      });
    default:
      return state;
  }
};
