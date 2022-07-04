import React from "react";
import ReactDOM from "react-dom";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { HashRouter } from "react-router-dom";
import i18n from "./i18n/i18n";
import { I18nextProvider } from "react-i18next";

ReactDOM.render(
  <HashRouter>
    <React.StrictMode>
      <I18nextProvider i18n={i18n}>
        <App />
      </I18nextProvider>
    </React.StrictMode>
  </HashRouter>,
  document.getElementById("CMPMicroFrontEnd")
);
reportWebVitals();
