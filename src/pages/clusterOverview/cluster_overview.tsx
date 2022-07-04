/** @format */
/**
 * @author Nav Pallav
 * @description Desiging the initial structure of CMP
 * @additionalNotes CMP Cluster overview changes will go here.
 */

import React, { useState, useEffect } from "react";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import { useNavigate } from "react-router";
import "./cluster_overview.scss";
import TextField from "@mui/material/TextField";
import SearchIcon from "@mui/icons-material/Search";
import NoDataFound from "../../utils/NoDataFound";
import CreateNewCluster from "../createNewCluster/CreateNewCluster";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { Button, CardActions, IconButton, Menu, MenuItem } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import * as utils from "../../environments/environment";
import axios from "axios";
import Loader from "../../components/loader/Loader";
import ShowNotification from "../../components/alerts/Alert";
import { useTranslation } from 'react-i18next';
import MoreVertIcon from '@mui/icons-material/MoreVert';

export default function ClusterOverview() {
    const { t: translate, i18n } = useTranslation();
    const [clusterOriginalData, setClusterOriginalData] = useState<any>([]); // to maintain the original state of the data as per React
    const [clusterData, setClusterData] = useState<any>([]); // to perform the filter options and reset it to original data.
    const [isModalOpen, setModal] = useState(false);
    const [modalData, setModalData] = useState<any>({
        title:translate("create_new_cluster"),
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
    const noRecordFound: String = translate("no_records_found_text");
    const noDataFound: String = translate("no_cluster_created_text");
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


    const searchCluster = (event: any) => {
      const filteredCluster = clusterOriginalData.filter((data: any) =>
        data.name.toLowerCase().includes(event.target.value.toLowerCase())
      );
      setClusterData(filteredCluster);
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
                setClusterOriginalData(response[1]["data"]);
                setClusterData(response[1]["data"]);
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
                status: "Draft",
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
              let errorCode = error.response.data.errorCode;
              let message: string = "";
              if(errorCode == "0004"){
                  message = translate("msg_existing_cluster_validation");
              }else {
                  message = translate(errorCode);
              }
              setDataToDisplay({
              "title": 'Error',
              "message": message,
              "severity": "error",
              "notificationCount": "1"
                }); 
                setShowAlert(true);
            });
    }

    const refreshClusterList = () => {
        getClusterList().then((response: any) => {
            setClusterData(response.data);
            setClusterOriginalData(response.data);
        });
    };

    return (
      <React.Fragment>
        <div className="side_padding pd_1">
          <div className="heading_caption">Cluster Overview</div>
          <div>
            <div className="display">
              <div>
                <ThemeProvider theme={modalButton}>
                  <Button
                    color="primary"
                    variant="contained"
                    disableElevation
                    onClick={openClusterAssociation}
                    className="btns"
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
                  label={translate("search_by_name")}
                  className="text_filed"
                  InputProps={{
                    endAdornment: <SearchIcon />
                  }}
                  onChange={(event) => {
                    searchCluster(event);
                  }}
                  size="small"
                />
              </div>
            </div>
          </div>

          <div>
            {clusterOriginalData && clusterOriginalData.length > 0 ? (
              <div>
                {clusterData && clusterData.length > 0 ? (
                  <div className="pd_1 cards">
                    {clusterData.map((data: any, index: number) => (
                        <CardLayout refress={setDataForClusterView} data={data} key={index} />
                    ))}
                  </div>
                ) : (
                    !loading && <div className='no_cluster_design'> <NoDataFound message= {noRecordFound} /> </div>
                )}
              </div>
            ) : (
              !loading && <div className='no_cluster_design'> <NoDataFound message={noDataFound} /> </div>
            )}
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
            <div className="loader">
              <Loader />
            </div>
          )}
        </div>
      </React.Fragment>
    );
}

const CardLayout = (props: any) => {
    const baseURL = utils.baseURL;
    const [showAlert, setShowAlert] = useState(false);
    function getClusterList() {
        return axios.get(baseURL + "cluster/list");
    }
    const [setClusterData] = useState<any>([]);
    const [setClusterOriginalData] = useState<any>([]);
    const refreshClusterList = () => {
        getClusterList().then((response: any) => {
            setClusterData(response.data);
            setClusterOriginalData(response.data);
        });
    };
    const [dataToDisplay, setDataToDisplay] = useState({
        title: "",
        message: "",
        severity: "",
        notificationCount: "",
    });
    const ITEM_HEIGHT = 48;
    const options = [
        'Delete'
    ];
    const navigate = useNavigate();
    const handleClick = () => {
        navigate('/clusterOverview/clusterDetails', { state: props.data.id});
      }
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const [isModalOpen, setModal] = useState(false);
    const open = Boolean(anchorEl);
    const handleClicksetAnchorEvent = (event?: any, data?: any) => {
        setAnchorEl(event.currentTarget);
    };
    function handleCloseModal(event?: any, data?: any) {
        setModal(false);
    }
    function handleAlertClose() {
        setShowAlert(false);
    }
    function displayDeleteClusterSuccess() {
        setDataToDisplay({
            title: "Deleted",
            message: "Cluster Deleted Successfully!",
            severity: "success",
            notificationCount: "1",
        });
        setShowAlert(true);
    }
    const [deleteStatus, setDeleteStatus] = useState(false);
    const deleteCluster = () => {
        setAnchorEl(null);
        axios
            .delete(baseURL + "cluster/" + props.data.id + "/delete")
            .then((response: any) => {
                handleCloseModal();
                displayDeleteClusterSuccess();
                setDeleteStatus(true);
                props.refress();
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
    };
    const handleClose = () => {
        setAnchorEl(null);
    };
      const { t:translate, i18n } = useTranslation()
    return (
        <Card className='card'> 
           
            <CardContent className='card_content'>
            <div className="jcb">
            <div>
                <Typography
                    gutterBottom
                    variant='h5'
                    component='div'
                    className='cluster_name'
                    onClick={handleClick}
                >
                    {props.data.name}
                </Typography>
                </div>
                <div>
                <IconButton
               aria-label="more"
               id="long-button"
               aria-controls={open ? "long-menu" : undefined}
               aria-expanded={open ? "true" : undefined}
               aria-haspopup="true"
               onClick={handleClicksetAnchorEvent}
             >
               <MoreVertIcon />
             </IconButton>
             </div>
             </div>
             <Menu
               id="long-menu"
               MenuListProps={{
                 "aria-labelledby": "long-button",
               }}
               anchorEl={anchorEl}
               open={open}
               onClose={handleClose}
               PaperProps={{
                 style: {
                   maxHeight: ITEM_HEIGHT * 4.5,
                   width: "20ch",
                },
               }}
             >
               {options.map((option) => (
                 <MenuItem
                   key={option}
                   selected={option === "Delete"}
                   onClick={()=>{deleteCluster()}}
                 >
                   {option}
                 </MenuItem>
               ))}
             </Menu>
             {showAlert && (
              <ShowNotification
                showToast={showAlert}
                data={dataToDisplay}
                onAlertClose={handleAlertClose}
              />
            )}
                <Typography
                    variant='body2'
                    color='text.secondary'
                    className='apv_count'
                    component='div'
                    onClick={handleClick}
                >
                    <div>
                    <label>APVs:</label>
                        <span>&nbsp;{props.data.apvCount}</span>
                    </div>

                    <div>
                      <span className="label_color">{translate("cluster_type")}:</span>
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

