/** @format */
/**
 * @author Nav Pallav
 * @Refactored Nav Pallav (From .js to .tsx)
 * @description Sidebard logic goes here, for click of pages
 */

import React from "react";
import Box from "@mui/material/Box";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { NavLink } from "react-router-dom";
import * as utils from "../../environments/environment";
import { Sidebar } from "primereact/sidebar";
import Paper from "@mui/material/Paper";
import MenuList from "@mui/material/MenuList";
import MenuItem from "@mui/material/MenuItem";
import { SidebarData } from "./sidebar_data";
import "./sidebar.scss";
import DashboardIcon from "@mui/icons-material/Dashboard";
import GridOnIcon from "@mui/icons-material/GridOn";
import InfoIcon from "@mui/icons-material/Info";
import { Typography } from "@material-ui/core";
import { useTranslation } from "react-i18next";

const baseURL = utils.baseURL;
const navigationRoute = SidebarData;

export default function AppSidebar({ sidebarVisible, toggleSidebar }: any) {
  const { t: langTranslate, i18n } = useTranslation();
  const hideSidebar = () => {
    toggleSidebar(false);
  };
  return (
    <Sidebar visible={sidebarVisible} onHide={hideSidebar}>
      <Box className="sidebar-box">
        <div>
          <Box className="inner-box">
            <Paper className="sidebar-container">
              <MenuList>
                <MenuItem>
                  <NavLink className="menu-link" to="/">
                    <ListItemIcon>
                      <DashboardIcon className="sidebar-icons" />
                    </ListItemIcon>
                    <ListItemText>
                      <Typography className="sidebar-menu-item">
                        {langTranslate("dashboard_navigation")}{" "}
                      </Typography>
                    </ListItemText>
                  </NavLink>
                </MenuItem>
                <MenuItem>
                  <NavLink className="menu-link" to="/apvPreFilterView">
                    <ListItemIcon>
                      <InfoIcon className="sidebar-icons" />
                    </ListItemIcon>
                    <ListItemText>
                      <Typography className="sidebar-menu-item">
                        {langTranslate("mainmenu_apv_overview")}{" "}
                      </Typography>
                    </ListItemText>
                  </NavLink>
                </MenuItem>
                <MenuItem>
                  <NavLink className="menu-link" to="/apvOverviewNew">
                    <ListItemIcon>
                      <InfoIcon className="sidebar-icons" />
                    </ListItemIcon>
                    <ListItemText>
                      <Typography className="sidebar-menu-item">
                        {langTranslate("Apv Overview New")}{" "}
                      </Typography>
                    </ListItemText>
                  </NavLink>
                </MenuItem>
                <MenuItem>
                  <NavLink className="menu-link" to="/clusterOverview">
                    <ListItemIcon>
                      <GridOnIcon className="sidebar-icons" />
                    </ListItemIcon>
                    <ListItemText>
                      <Typography className="sidebar-menu-item">
                        {langTranslate("cluster_overview_header")}{" "}
                      </Typography>
                    </ListItemText>
                  </NavLink>
                </MenuItem>
              </MenuList>
            </Paper>
          </Box>
        </div>
      </Box>
    </Sidebar>
  );
}
