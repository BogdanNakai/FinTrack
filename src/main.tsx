import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import { Provider } from "react-redux";
import { store } from "./app/store";
import App from "./App.tsx";
import AppProvider from "./context/AppContext/AppProvider.tsx";
import ErrorBoundary from "./components/ErrorBoundary.tsx";
import { theme } from "./theme.ts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <Provider store={store}>
          <ThemeProvider theme={theme}>
            <AppProvider>
              <App />
            </AppProvider>
          </ThemeProvider>
        </Provider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>,
);
