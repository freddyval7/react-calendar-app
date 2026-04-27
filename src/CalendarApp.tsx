import { Provider } from "react-redux";
import { BrowserRouter } from "react-router";
import { AppRouter } from "./routes/AppRouter";
import { store } from "./Store/store";

export const CalendarApp = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </Provider>
  );
};
