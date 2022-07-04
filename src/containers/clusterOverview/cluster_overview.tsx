/** @format */
/**
 * @author Nav Pallav
 * @description Desiging the initial structure of CMP
 * @additionalNotes CMP Cluster overview changes will go here.
 */

import React, { useState, useEffect, useRef } from "react";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import { useNavigate } from "react-router";
import "./cluster_overview.scss";
import TextField from "@mui/material/TextField";
import SearchIcon from "@mui/icons-material/Search";
import ClusterData from "../../assets/json/clusterData.json";
import NoDataFound from "../../utils/NoDataFound";
import NorecordFound from "../../utils/NoRecordFound";
import CreateNewCluster from "../createNewCluster/CreateNewCluster";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { Button, CardActions } from "@mui/material";
import CircularProgress from "@mui/material/CircularProgress";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import * as utils from "../../environments/environment";
import axios from "axios";
import Loader from "../../components/loader/Loader";
import ShowNotification from "../../components/alerts/Alert";
import { Link } from "react-router-dom";
export default function ClusterOverview() {
    const [clusterData, setClusterData] = useState<any>([]);
    const [isModalOpen, setModal] = useState(false);
    const [modalData, setModalData] = useState<any>({
        title: "Create new Cluster",
        clusterSectionToDisplay: "CREATE_CLUSTER",
        viewDetails: "CLUSTER_OVERVIEW",
        data: "",
    });

    const [dataToDisplay, setDataToDisplay] = useState({
        title: "",
        message: "",
        severity: "",
        notificationCount: "",
    });
    const getUserDetails: any = JSON.parse(
        sessionStorage.getItem("user") || "{}"
    );
    const noRecordFound: String = "No clusters have been created.";
    const baseURL = utils.baseURL;
    const [showAlert, setShowAlert] = useState(false);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const modalButton = createTheme({
        palette: {
            primary: {
                main: "#00182C",
                contrastText: "#FFFF",
            },
        },
        typography: {
            button: {
                textTransform: "none",
            },
        },
    });

    useEffect(() => {
        setDataForClusterView();
    }, []);

    // this code has to be relooked again, and to be modified as per react state logic.
    const searchCluster = (event: any) => {
        let filteredCluster;
        let data1 = JSON.parse(sessionStorage.getItem("clusterList") || "{}");
        if (event.target.value) {
            filteredCluster = clusterData.filter((data: any) => {
                return data.name
                    .toLowerCase()
                    .includes(event.target.value.toLowerCase());
            });
            filteredCluster && filteredCluster.length > 0
                ? setClusterData(filteredCluster)
                : setClusterData(data1);
        } else {
            setClusterData(data1);
        }
    };

    const resetClusterView = () => {
        setClusterData([]);
    };

    function openClusterAssociation() {
        setModal(true);
    }

    const setDataForClusterView = async () => {
        try {
            setLoading(true);
            await Promise.all([
                getAttributeToCreateCluster(),
                getClusterList(),
            ]).then((response: any) => {
                setModalData({ ...modalData, ["data"]: response[0].data });
                setClusterData(response[1]["data"]);

                // this code has to be relooked again, and to be modified as per react state logic.
                sessionStorage.removeItem("clusterList");
                sessionStorage.setItem(
                    "clusterList",
                    JSON.stringify(response[1]["data"])
                );
                setLoading(false);
            });
        } catch {
            setLoading(false);
            throw Error("Promise failed");
        }
    };

    function getClusterList() {
        return axios.get(baseURL + "cluster/list");
    }

    function getAttributeToCreateCluster() {
        return axios.get(baseURL + "cluster/attributes/values");
    }

    function handleCloseModal(event?: any, data?: any) {
        setModal(false);
    }

    function handleAlertClose() {
        setShowAlert(false);
    }

    function displayCreateClusterSuccess() {
        setDataToDisplay({
            title: "Created",
            message: "Cluster Created Successfully!",
            severity: "success",
            notificationCount: "1",
        });
        setShowAlert(true);
    }

    function onSubmitCreateCluster(data: any) {
        let createdCluster:any, clusterTypeRequest:String;

        clusterTypeRequest = (data.clusterType['id']=== 1)? "MODELYEAR" : "MARKET";
        createdCluster = {
            name: data.clusterName.trim(" "),
            apvIds: null,
            attributes: {
                technicalModelYear: {
                    name: data.modelYear.name,
                    pdmCode: data.modelYear.pdmCode,
                    code: data.modelYear.code,
                },
                market: data.market,
                modelSeries: data.modelSeries,
            },
            details: {
                status: "",
                type: clusterTypeRequest,
                timeSpan: data.timeSpan.span,
                comment: data.comments
            }
        };

        createNewCluster(createdCluster);
    }

    function createNewCluster(data: any) {
        axios
            .post(baseURL + "cluster/create", data)
            .then((response: any) => {
                handleCloseModal();
                displayCreateClusterSuccess();
                refreshClusterList();
            })
            .catch((error) => {
                let message = error.response.data.message;
                setDataToDisplay({
                    title: "Error",
                    message: message,
                    severity: "error",
                    notificationCount: "1",
                });
                setShowAlert(true);
            });
    }

    const refreshClusterList = () => {
        getClusterList().then((response: any) => {
            setClusterData(response.data);
        });
    };

    return (
        <React.Fragment>
            <div>
                {clusterData && clusterData.length > 0 ? (
                    <div className='display'>
                        <div>
                            <ThemeProvider theme={modalButton}>
                                <Button
                                    color='primary'
                                    variant='contained'
                                    disableElevation
                                    onClick={openClusterAssociation}
                                    className='btns'
                                >
                                    Create New Cluster
                                </Button>
                            </ThemeProvider>
                        </div>
                        {/* <div className={styles.svg_icons}>
                            <FilterAltIcon/>
                        </div> */}
                        <div>
                            <TextField
                                label='Search by name'
                                className='text_filed'
                                InputProps={{
                                    endAdornment: <SearchIcon />,
                                }}
                                onChange={(event) => {
                                    searchCluster(event);
                                }}
                                size='small'
                            />
                        </div>
                    </div>
                ) : (
                    void 0
                )}

                <div className='side_padding pd_1'>
                    {clusterData && clusterData.length > 0 ? (
                        <div className='heading_caption'>Cluster Overview</div>
                    ) : (
                        void 0
                    )}
                    <div className='pd_1 cards'>
                        {clusterData && clusterData.length > 0 ? (
                            clusterData.map((data: any, index: number) => (
                                <CardLayout data={data} key={index} />
                            ))
                        ) : (
                            <div className='no_cluster_design'>
                                <div className='text_color'>
                                    <NoDataFound message={noRecordFound} />
                                </div>
                                <div>
                                    <ThemeProvider theme={modalButton}>
                                        <Button
                                            color='primary'
                                            variant='contained'
                                            disableElevation
                                            onClick={openClusterAssociation}
                                        >
                                            Create New Cluster
                                        </Button>
                                    </ThemeProvider>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <CreateNewCluster
                    IsModalOpened={isModalOpen}
                    onCloseModal={handleCloseModal}
                    outputFromModal={onSubmitCreateCluster}
                    data={modalData}
                />

                {showAlert && (
                    <ShowNotification
                        showToast={showAlert}
                        data={dataToDisplay}
                        onAlertClose={handleAlertClose}
                    />
                )}
                {loading && (
                    <div className='loader'>
                        <Loader />
                    </div>
                )}
            </div>
        </React.Fragment>
    );
}

const CardLayout = (props: any) => {
    const navigate = useNavigate();
    const handleClick = () => {
        navigate('/clusterOverview/clusterDetails', { state: props.data.id});
      }
    return (
        <Card className='card' onClick={handleClick}> 
           
            <CardContent className='card_content'>
                <Typography
                    gutterBottom
                    variant='h5'
                    component='div'
                    className='cluster_name'
                >
                    {props.data.name}
                </Typography>
                <Typography
                    variant='body2'
                    color='text.secondary'
                    className='apv_count'
                    component='div'
                >
                    <div>
                        <span className="label_color">Number of APV's assigned:</span>
                        <span>&nbsp;{props.data.apvCount}</span>
                    </div>

                    <div>
                        <span className="label_color">Cluster Type:</span>
                        <span>&nbsp;{props.data.details?.type}</span>
                    </div>

                    <div className="pd_1">
                        <span>{props.data.details?.comment}</span>
                    </div>
                    
                </Typography>
            </CardContent>
            <CardActions></CardActions>
        </Card>
    );
};
