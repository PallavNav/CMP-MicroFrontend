/** @format */
/**
 * @author Nav Pallav
 * @Refactored Nav Pallav (From .js to .tsx)
 * @description first component to load
 */

import "./App.scss";
import Grid from "@material-ui/core/Grid";
import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import axios from "axios";
import ClusterOverview from "./pages/clusterOverview/cluster_overview";
import Dashboard from "./pages/dashboard/dashboard";
import APVOverview from "./pages/apvOverview/apv_overview";
import ClusterDetails from "./pages/clusterDetails/clusterDetails";
import APVOverviewPreFilter from "./pages/apvPreFilterView/apv_pre_filter_view";
import APVOverviewNew from './pages/apvOverviewNew/apv_overview_new'
import { url } from "./environments/environment";
import _ from "lodash";
import { Suspense } from "react";
import Loader from "./components/loader/Loader";
import Layout from "./components/layout/layout";

//@ts-ignore
function App() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [isFilterOverlay, setIsFilterOverlay] = useState(false);
  const [loading, setLoading] = useState(true);

  let isMount = true;
  useEffect(() => {
    setLoading(true);
    axios
      .get(url + "/current-user")
      .then((response: any) => {
        if (isMount) {
          sessionStorage.setItem("user", JSON.stringify(response));
          setUser(response);
          setLoading(false);
        }
      })
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
    return () => {
      isMount = false;
    };
  }, []);

  return (
    <>
      <Suspense fallback={<Loader />}>
        <Layout />
        <Grid className="main-section">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route
              path="/apvPreFilterView"
              element={<APVOverviewPreFilter parentToChild={isFilterOverlay} />}
            />
            <Route path="/apvOverviewNew" element={<APVOverviewNew />} />
            <Route path="/apvOverview" element={<APVOverview />} />
            <Route path="/clusterOverview" element={<ClusterOverview />} />
            <Route
              path="/clusterOverview/clusterDetails"
              element={<ClusterDetails />}
            />
            {/* <Route path="/clusterOverview/clusterDetails" element={<ClusterDetails />} />              */}
          </Routes>
        </Grid>
      </Suspense>
      {loading && (
        <div className="loader">
          <Loader />
        </div>
      )}
    </>
  );
}

export default App;
