import React, { useEffect, useState } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { Redirect, Switch, Route } from "react-router-dom";
import { Provider, useDispatch, useSelector } from "react-redux";
import { EventsStore } from "./AppReducer";
import "./App.scss";
import { buildQueryData } from "./utils/buildQueryData";
import { fetchEvents } from "./AppActions";
import { initialDateTimeInterval } from "./constants/initialData";
import { debounce } from "./utils/debounce";

const EventsContent = React.lazy(() => import("./components/eventsContent"));
const EventDetails = React.lazy(() => import("./components/eventDetails"));

const debouncedFetchEvents = debounce((dispatch, params) => {
  dispatch(fetchEvents(params));
}, 1000);

export const DEFAULT_PER_PAGE = 50;

const Events = ({ t, store }) => {
  useEffect(() => {
    store.injectReducer("EventsStore", EventsStore);
  }, []);

  const dispatch = useDispatch();

  const { role, account, location } = useSelector((state) => state.host.user);

  const [dateTimeInterval, setDateTimeInterval] = useState(initialDateTimeInterval);
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [isSelectedAll, setIsSelectedAll] = useState(false);

  const [direction, setDirection] = useState(null);
  const [column, setColumn] = useState(null);

  useEffect(() => {
    dispatch(
      fetchEvents(
        buildQueryData({
          search: search,
          pageLimit: DEFAULT_PER_PAGE,
          pageOffset: (currentPage - 1) * DEFAULT_PER_PAGE,
          from: dateTimeInterval.startDate,
          to: dateTimeInterval.endDate,
          sort: column,
          order: direction,
        })
      )
    );
  }, [role, account, location, dateTimeInterval, currentPage, column, direction]);

  const handlePaginationChange = (e, { activePage }) => {
    setCurrentPage(activePage);
  };

  const handleInputSearch = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);

    debouncedFetchEvents(
      dispatch,
      buildQueryData({
        search: e.target.value,
        pageLimit: DEFAULT_PER_PAGE,
        pageOffset: (currentPage - 1) * DEFAULT_PER_PAGE,
        from: dateTimeInterval.startDate,
        to: dateTimeInterval.endDate,
        sort: column,
        order: direction,
      })
    );
  };

  const handleSort = (column) => {
    setColumn(column);
    setDirection(direction === "ascending" ? "descending" : "ascending");
  };

  const clearFilters = () => {
    setDateTimeInterval(initialDateTimeInterval);
    setSearch("");
    if (dateTimeInterval.startDate || dateTimeInterval.endDate || search) {
      setCurrentPage(1);
      dispatch(
        fetchEvents(
          buildQueryData({
            search: search,
            pageLimit: DEFAULT_PER_PAGE,
            pageOffset: (currentPage - 1) * DEFAULT_PER_PAGE,
            from: dateTimeInterval.startDate,
            to: dateTimeInterval.endDate,
            sort: column,
            order: direction,
          })
        )
      );
    }
  };

  return (
    <Provider store={store}>
      <Router basename={process.env.NODE_ENV === "production" ? "/telemetry" : ""}>
        <Switch>
          <Route
            exact
            path={"/events"}
            render={() => (
              <EventsContent
                t={t}
                handlePaginationChange={handlePaginationChange}
                handleInputSearch={handleInputSearch}
                clearFilters={clearFilters}
                dateTimeInterval={dateTimeInterval}
                isSelectedAll={isSelectedAll}
                setIsSelectedAll={setIsSelectedAll}
                setDateTimeInterval={setDateTimeInterval}
                currentPage={currentPage}
                search={search}
                column={column}
                direction={direction}
                handleSort={handleSort}
              />
            )}
          />
          <Route exact path={"/events/:event_id"} render={() => <EventDetails t={t} />} />
          <Redirect to={`/`} />
        </Switch>
      </Router>
    </Provider>
  );
};

export default Events;
