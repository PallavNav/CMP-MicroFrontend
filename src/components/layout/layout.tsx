import React, { useState, useEffect } from "react";
import Header from "../header/header";
import AppSidebar from "../sidebar/sidebar";
import "./layout.scss";

const Layout = (props: any) => {
  const [sidebarVisible, setSidebarVisible] = useState(false);

  const toggleSidebar = (status: any) => {
    setSidebarVisible(status);
  };

  return (
    <>
      <div className="layout-wrapper">
        <div className="layout-topbar">
          <Header toggleSidebar={toggleSidebar} />
        </div>
        <div className="layout-main-container">
          <div className="layout-sidebar p-sidebar-left p-sidebar">
            <AppSidebar
              toggleSidebar={toggleSidebar}
              sidebarVisible={sidebarVisible}
            />
          </div>
          <div
            className={`main-container ${
              sidebarVisible ? "hide-main" : "expand-main"
            }`}
          >
            {props.children}
          </div>
        </div>
      </div>
    </>
  );
};
export default Layout;