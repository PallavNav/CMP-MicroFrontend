/** @format */
/**
 * @author Nav Pallav
 * @description Maintaining the initial route for CMP
 * @additionalNotes All the route and sub route design changes will be going here.
 */

import React from "react";
import InfoIcon from "@mui/icons-material/Info";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import DashboardIcon from "@mui/icons-material/Dashboard";
import GridOnIcon from "@mui/icons-material/GridOn";

export const SidebarData = [
    { icon: <DashboardIcon />, linkTo: "/", navId: 1, title: "Dashboard" },
    // {
    //     icon: <FilterAltIcon />,
    //     label: "Pre Filter",
    //     linkTo: "/apvPreFilterView",
    //     navId: 2,
    //     title: "Pre Filter",
    // },
    {
        icon: <InfoIcon />,
        linkTo: "/apvOverview",
        navId: 2,
        title: "mainmenu_apv_overview",
    },
    {
        icon: <GridOnIcon />,
        linkTo: "/clusterOverview",
        navId: 3,
        title: "Cluster Overview",
    },
    {
        icon: <InfoIcon />,
        // linkTo: "/apvOverviewNew",
        linkTo: "/apvPreFilterView",
        navId: 4,
        title: "Apv Overview New",
    },
];
