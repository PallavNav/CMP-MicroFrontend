
/* eslint-disable react/jsx-no-undef */
/*import React libraries */
import React, { useState, useEffect, useRef } from "react";
import MUIDataTable from "mui-datatables";
import axios from "axios";
import CloseIcon from '@mui/icons-material/Close';
import { useNavigate } from "react-router";
import { useLocation } from "react-router-dom";
import { Tooltip, IconButton, FormGroup, FormLabel, TextField } from "@material-ui/core";
import ShowNotification from "../../components/alerts/Alert";
import GridOnIcon from "@mui/icons-material/GridOn";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import TextareaAutosize from "@mui/material/TextareaAutosize";
import ForumRoundedIcon from "@mui/icons-material/ForumRounded";
import { useTranslation } from "react-i18next";
import FormControl from '@mui/material/FormControl';

/* import all custom file */
import * as utils from "../../environments/environment";
import Loader from "../../components/loader/Loader";
import Pagination from "./pagination";
import CreateNewCluster from "../../pages/createNewCluster/CreateNewCluster";

/* import css*/
import "./apv_overview_new.scss";
import { Add } from "@material-ui/icons";
import MarketSpecificAttribute from "../../assets/json/marketSpecificAttribute.json";
import ClusterData from "../../assets/json/clusterData.json";
import Button from '@mui/material/Button';
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import InputLabel from "@mui/material/InputLabel";
/* at the end import image if any*/

const baseURL = utils.baseURL;


const APVOverviewNew = (props: any) => {
  const { t: translate, i18n } = useTranslation();
  let emptyComment = {
    comment: "",
  };
  let commentPayloadObj = null;
  const [error, setError] = React.useState(null);
  let location = useLocation();
  let props_additional_attribute = props.additionalAttribute;
  let navigate = useNavigate();
  const [apvData, setApvData] = useState<any>([]);
  const [loading, setLoading] = useState(true);
  const [metaDataa, setMetaDataa] = useState<any>(1);
  const [customers, setCustomers] = useState<any>(null);
  const [selectedCustomers, setSelectedCustomers] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [basicFirst, setBasicFirst] = useState(0);
  const [basicRows, setBasicRows] = useState(100);
  const apvFilterOp: any = useRef(null);
  const [isFilterOverlay, setIsFilterOverlay] = useState(true);
  const [selectedRecords, setSelectedRecords] = useState<any>("");
  const [commentDialog, setCommentDialog] = useState(false);
  const [comments, setComments] = useState(emptyComment);
  const [submitted, setSubmitted] = useState(false);
  const [commnetValue, setCommentValue] = useState("");
  const [apvListData, setApvListDataa] = useState(null);
  const [showAlert, setShowAlert] = useState(false);
  const [isModalOpen, setModal] = useState(false);
  const [textarea, setTextarea] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [attributeValue, setAttributeValue] = useState("");
  const [attribute, setAttribute] = useState<any>("");
  const [templateDataData, setTemplateData] = useState<any>({
    title: "Assign Cluster",
    clusterSectionToDisplay: "ASSIGN_CLUSTER",
    viewDetails: "APV_OVERVIEW",
    data: "",
  });
  const [selectedApvs, setSelectedApvs] = useState<any>(null);
  const [dataToDisplay, setDataToDisplay] = useState({
    title: "",
    message: "",
    severity: "",
    notificationCount: "",
  });

  const formatDate = (date: any) => {
    if (date) {
      var d = new Date(date),
        month = "" + (d.getMonth() + 1),
        day = "" + d.getDate(),
        year = d.getFullYear();

      if (month.length < 2) month = "0" + month;
      if (day.length < 2) day = "0" + day;

      return [day, month, year].join(".");
    }
  };

  const handleAlertClose = () => {
    setShowAlert(false);
  };
  const closeAddAttributeDialog = () => {
    setAttribute("")
    setAttributeValue("")
    setOpenModal(false);
  }
  const saveAttributes = () => {
    let attributeList: any = [];
  
    if (attributeValue.length) {
      attributeList = attributeValue;
    } else {
      attributeList = attribute.en;
    }
  
    if (attributeList) {
      let wippsHeader = ClusterData.apvHeadersData.map(element => {
        return element.toLowerCase();
      }),
      additional_attribute = props_additional_attribute.map((element: string) => {
        return element.toLowerCase();
      }),
      wippsHeaderfinalarray = [...wippsHeader,...additional_attribute],
        apicallflag = true;
  
      if (wippsHeaderfinalarray.includes(attributeList.trim().toLowerCase())) {
        apicallflag = false;
      }
  
      if (apicallflag) {
        let payloadObj = [attributeList];
        axios
          .post(baseURL + `cluster/${props.clusterId}/additionalAttribute`, payloadObj)
          .then((responseData) => {
            let message = translate("msg_for_saved_attribute");
            setDataToDisplay({
              "title": 'Success',
              "message": message,
              "severity": "success",
              "notificationCount": "1"
            });
          props_additional_attribute.map((data:any,index:number)=>{
            columns.push(
              {
              name: "",
              label: `${data}`,
              options: {
                filter: true,
                sort: true,
                customBodyRenderLite: (dataIndex: any) => {
                  let val = ""
                  return val;
                }}})
              })
              setColumns(columns)
              props.handlePageChange();
            setShowAlert(true);
          })
          .catch((error) => {
            setError(error.message);
          });
      }
      else {
        let message = translate("header_already_exist");
        setDataToDisplay({
          "title": 'Error',
          "message": message,
          "severity": "error",
          "notificationCount": "1"
        });
        setShowAlert(true);
        apicallflag = false;
      }
      closeAddAttributeDialog();
      
    } else {
      // error handling
    }
    setAttributeValue("");
    setAttribute("");
  
  }

  const handlePageChange = (page: any) => {
    setCurrentPage(page);
    setLoading(true);
    let pageNumber: number = page;
    location.pathname == "/clusterOverview/clusterDetails"
      ? props.handlePageChange(pageNumber)
      : fetchAVP(null, pageNumber);
  };

  const fetchAVP = async (reqObj: any, pageNumber: any) => {
    // coment this code as this belongs to prefilter

    //   let reqPayload: any;
    //   if (reqObj) {
    //       apvFilterOp.current.toggle(false);
    //    }
    //     reqPayload = reqObj ? reqObj : location.state;
    //     reqPayload.filterObj.metadata = {
    //     pageIndex: pageNumber,
    //     pageSize: 100,
    //     sort: null,
    // };

    let reqPayload: any;
    reqPayload = {
      fromDate: "2016-01-15",
      market: [],
      metadata: { pageIndex: pageNumber, pageSize: 100, sort: null },
      modelSeries: [
        { name: "C118", code: "F118", selected: true },
        { name: "C166", code: "F166", selected: true },
      ],
      toDate: "2032-02-02",
    };
    setLoading(true);
    await axios
      .post(baseURL + "fetchAPVs", reqPayload)
      .then((response) => {
        let metaDataa: any = response.data.metadata;
        setMetaDataa(metaDataa);
        axios
          .get(baseURL + "fetchAllAPVComments")
          .then((commentData) => {
            setLoading(false);
            let apvlist = response.data.data;
            setApvListDataa(apvlist);
            bindComment(apvlist, commentData.data);
          })
          .catch((error) => {
            setError(error.message);
          });
      })
      .catch((error) => {
        setError(error.message);
      });
  };

  const fetchClusterAVP = async (pageNumber: any) => {
    setLoading(true);
    let metaDataa: any = props.apvRes.metadata;
    let apvlist = props.apvRes.data;
    setMetaDataa(metaDataa);
    setLoading(false);
    setApvListDataa(apvlist);
    setApvData(apvlist);
  };

  useEffect(() => {
    if (location.pathname == "/clusterOverview/clusterDetails") {
      fetchClusterAVP(0);
      assignAPVToClusterDetails();
    } else {
      fetchAVP(null, 0);
    }
  }, [props.apvRes]);

  const bindComment = (apvList: any, apvComment: any) => {
    if (apvComment.length > 0) {
      apvComment.forEach((element: any) => {
        apvList.forEach((comment: any) => {
          if (element.apvId === comment.apvId) {
            comment.apvJsonBody.comment = element.comment;
          }
        });
      });
    }
    setApvData(apvList);
    setLoading(false);
  };

  const assignAPVToClusterDetails = async () => {
    try {
      await Promise.all([
        getAttributeToCreateCluster(),
        getExistingClusterList(),
      ]).then((response: any) => {
        response[0].data["existingClusterName"] = response[1].data;
        response[0].data["existingClusterName"] = response[0].data[
          "existingClusterName"
        ].filter((ele: any) => {
          return ele.details.type == "MARKET";
        });
        setTemplateData({
          ...templateDataData,
          ["data"]: response[0].data,
        });
      });
    } catch {
      throw Error("Promise failed");
    }
  };

  const getExistingClusterList = () => {
    return axios.get(baseURL + "cluster/list");
  };

  const getAttributeToCreateCluster = () => {
    return axios.get(baseURL + "cluster/attributes/values");
  };
  const handleCloseModal = (event: any, data: any) => {
    setModal(false);
  };

  const onSubmitCreateCluster = (data: any) => {
    let assignedCluster = {},
      createdCluster: any = {},
      clusterTypeRequest: String;
    if (data && data.clusterIds && Array.isArray(data.clusterIds)) {
      assignedCluster = {
        clusterIds: data.clusterIds,
      };
      handleAPVAssignment("ASSIGNMENT_TRANSACTION", assignedCluster);
    } else {
      let listOfAPVIDs: string[] = [];

      clusterTypeRequest =
        data.clusterType["id"] === 1 ? "MODELYEAR" : "MARKET";
      selectedApvs.forEach((data: any) => {
        listOfAPVIDs.push(data.apvId);
      });

      createdCluster = {
        name: data.clusterName.trim(" "),
        apvIds: selectedApvs && selectedApvs.length > 0 ? listOfAPVIDs : null,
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
          comment: data.comments,
        },
      };
      if (location.pathname == "/clusterOverview/clusterDetails") {
        let technicalModelYear: any;
        let listOfTechnicalModelYear: any;
        selectedApvs.forEach((data: any, i: number) => {
          technicalModelYear = data.apvJsonBody.technicalModelYear
            .slice(0, -1)
            .split("(");
          listOfTechnicalModelYear = {
            name: technicalModelYear[0],
            code: technicalModelYear[1],
          };
        });
        createdCluster.attributes.technicalModelYear = listOfTechnicalModelYear;
      }
      handleAPVAssignment("CREATE_TRANSACTION", createdCluster);
    }
  };

  const handleAPVAssignment = (args: any, creatingClusterDetails: any) => {
    if (args && args === "CREATE_TRANSACTION") {
      createNewCluster(creatingClusterDetails);
    } else {
      asisgnAPVSToClusters(creatingClusterDetails);
    }
  };

  function createNewCluster(data: any) {
    axios
      .post(baseURL + "cluster/create", data)
      .then((response: any) => {
        setDataToDisplay({
          title: "Success",
          message: "APVs assigned to newly created Cluster!",
          severity: "success",
          notificationCount: "1",
        });
        setShowAlert(true);
        setTimeout((t) => {
          navigate("/clusterOverview");
        }, 2000);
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

  function asisgnAPVSToClusters(data: any) {
    let getRequestForAPVAssignment = new Map(),
      listOfClusterIDs: string[] = data.clusterIds,
      listOfAPVIDs: string[] = [],
      listOfTechnicalModelYear: any,
      setRequestForAPVAssignment: any = {};
    let technicalModelYear: any[] = [];
    selectedApvs.forEach((data: any, i: number) => {
      listOfAPVIDs.push(data.apvId);
      technicalModelYear = data.apvJsonBody.technicalModelYear
        .slice(0, -1)
        .split("(");
      listOfTechnicalModelYear = {
        name: technicalModelYear[0],
        code: technicalModelYear[1],
      };
    });
    getRequestForAPVAssignment.set("apvIds", listOfAPVIDs);
    getRequestForAPVAssignment.set("clusterIds", listOfClusterIDs);
    getRequestForAPVAssignment.set("TMY", listOfTechnicalModelYear);
    setRequestForAPVAssignment = {
      apvIds: getRequestForAPVAssignment.get("apvIds"),
      clusterIds: getRequestForAPVAssignment.get("clusterIds"),
      TMY: getRequestForAPVAssignment.get("TMY"),
    };

    axios
      .post(baseURL + "cluster/assignApvs", setRequestForAPVAssignment)
      .then((response) => {
        setModal(false);

        setDataToDisplay({
          title: "Success",
          message: "APVs are assigned to the selected Cluster!",
          severity: "success",
          notificationCount: "1",
        });
        setShowAlert(true);
      });
  }

  const saveCommnets = () => {
    let multipleCommentData: any = [];
    if (selectedRecords.length) {
      selectedRecords.forEach((element: any) => {
        let payloadObj = {
          apvId: element,
          comment: commnetValue,
        };
        multipleCommentData.push(payloadObj);
      });
      commentPayloadObj = multipleCommentData;
    } else {
      let payloadObj = {
        apvId: selectedRecords,
        comment: commnetValue,
      };
      multipleCommentData.push(payloadObj);
      commentPayloadObj = multipleCommentData;
    }
    setLoading(true);
    axios
      .post(baseURL + "saveAPVComments", commentPayloadObj)
      .then((commentData) => {
        bindComment(apvListData, commentData.data);
        setDataToDisplay({
          title: "Success",
          message: "Comment Saved successfully!",
          severity: "success",
          notificationCount: "1",
        });
        setShowAlert(true);
      })
      .catch((error) => {
        setError(error.message);
      });
    setCommentValue("");
    setSubmitted(true);
    setCommentDialog(false);
  };

  const saveClusterComments = () => {
    let apvIds: any = [];
    if (selectedRecords.length) {
      selectedRecords.forEach((element: any) => {
        apvIds.push(element);
      });
    } else {
      apvIds.push(selectedRecords);
    }
    let payloadObj = {
      apvIds: apvIds,
      comment: commnetValue,
    };
    setLoading(true);
    axios
      .post(baseURL + `cluster/${props.clusterId}/apv/comment`, payloadObj)
      .then((commentData) => {
        bindComment(apvListData, commentData.data);
        setDataToDisplay({
          title: "Success",
          message: "Comment Saved successfully!",
          severity: "success",
          notificationCount: "1",
        });
        setShowAlert(true);
      })
      .catch((error) => {
        setError(error.message);
      });
    setCommentValue("");
    setSubmitted(true);
    setCommentDialog(false);
  };

  const openMultiCommentDialog = () => {
    setComments(emptyComment);
    setSubmitted(false);
    setCommentDialog(true);
  };

  const openSingleCommentDialog = (rowData: any) => {
    setComments(emptyComment);
    setSubmitted(false);
    setCommentDialog(true);
  };

  const hideDialog = () => {
    commentPayloadObj = null;
    setSubmitted(false);
    setCommentDialog(false);
    setComments(emptyComment);
    setCommentValue("");
  };

  const activityBodyTemplate = (rowData: any) => {
    // return (
    //   <Button
    //     type="button"
    //     onClick={(e) => openSingleCommentDialog(rowData)}
    //     className="p-button-raised p-button-success p-button-rounded btnSinglecomment"
    //     icon="pi pi-pencil"
    //   ></Button>
    // );
  };
  const openAddAttributeDialog = () => {
    setTextarea(false);
    setDropdown(false);
    setOpenModal(true);
};
  const AddAdditonalAttribute = () => (
    <Button variant="contained"
      className="additoinalAttributeForMarket"
      style={props.clustertype === "MARKET" ? { display: '' } : { display: 'none' }}
      size="small"
      onClick={openAddAttributeDialog}>
      <Add />Add Attributes</Button>
  );
  const marketAttributes = MarketSpecificAttribute['marketAttribute'];
  


  const displayDate = (filterList: any, onChange: any, index: any, column: any) => {
    return (
      <div>
        <FormLabel>{column.label}</FormLabel>
        <FormGroup row>
          <TextField
            id="startDate"
            label="Start Date"
            type="date"
            InputLabelProps={{
              shrink: true,
            }}
            value={filterList[index][0] || ''}
            onChange={event => {
              filterList[index][0] = event.target.value;
              onChange(filterList[index], index, column);
            }}
            style={{ width: '45%', marginRight: '5%' }}
          />
          <TextField
            id="endDate"
            label="End Date"
            type="date"
            InputLabelProps={{
              shrink: true,
            }}
            value={filterList[index][1] || ''}
            onChange={event => {
              filterList[index][1] = event.target.value;
              onChange(filterList[index], index, column);
            }}
            style={{ width: '45%', marginRight: '5%' }}
          />
        </FormGroup>
      </div>
    );
  };
  let [columns, setColumns] = useState([
    {
      name: "Column 1",
      label : "",
      options: {}
    }])

   columns = [
    {
      name: "",
      label: "Actions",
      options: {
        filter: false,
        customBodyRender: activityBodyTemplate,
      },
    },
    {
      name: "apvJsonBody.AV_DECISION_STATUS",
      label: "DS",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let Dsval = apvData[dataIndex].apvJsonBody.AV_DECISION_STATUS;
          return Dsval;
        },
      },
    },
    {
      name: "apvJsonBody.MOPF",
      label: "MOPF",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val = formatDate(apvData[dataIndex].apvJsonBody.MOPF);
          return val;
        },
        filterType: "custom",
        customFilterListRender: (v: any) => {
          if (v[0] && v[1]) {
            return `Start Date: ${v[0]}, End Date: ${v[1]}`;
          } else if (v[0]) {
            return `Start Date: ${v[0]}`;
          } else if (v[1]) {
            return `End Date: ${v[1]}`;
          }
          return false;

        },
        filterOptions: {
          logic(date: any, filters: any) {
            var from: any;
            var to: any;
            var check = new Date(date);
            from = new Date(filters[0]);
            to = new Date(filters[1]);
            from.setDate(from.getDate() + 1);
            to.setDate(to.getDate() + 1);
            from = new Date(from).setHours(0, 0, 0, 0);
            to = new Date(to).setHours(23, 59, 59, 59);

            if (filters[0] && filters[1] && check >= to && check <= from) {
              return true;
            } else if (filters[0] && check >= to) {
              return true;
            } else if (filters[1] && check <= from) {
              return true;
            }
            return false;
          },
          display: displayDate
        },
      },
    },
    {
      name: "apvJsonBody.MARKET_LAUNCH",
      label: "Market Launch",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val = formatDate(apvData[dataIndex].apvJsonBody.MARKET_LAUNCH);
          return val;
        },
        filterType: "custom",
        customFilterListRender: (v: any) => {
          if (v[0] && v[1]) {
            return `Start Date: ${v[0]}, End Date: ${v[1]}`;
          } else if (v[0]) {
            return `Start Date: ${v[0]}`;
          } else if (v[1]) {
            return `End Date: ${v[1]}`;
          }
          return false;

        },
        filterOptions: {
          logic(date: any, filters: any) {
            var from: any;
            var to: any;
            var check = new Date(date);
            from = new Date(filters[0]);
            to = new Date(filters[1]);
            from.setDate(from.getDate() + 1);
            to.setDate(to.getDate() + 1);
            from = new Date(from).setHours(0, 0, 0, 0);
            to = new Date(to).setHours(23, 59, 59, 59);

            if (filters[0] && filters[1] && check >= to && check <= from) {
              return true;
            } else if (filters[0] && check >= to) {
              return true;
            } else if (filters[1] && check <= from) {
              return true;
            }
            return false;
          },
          display: displayDate
        },
      },
    },
    {
      name: "apvJsonBody.changeDate",
      label: "Latest Update from WiPPS",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val = formatDate(apvData[dataIndex].apvJsonBody.changeDate);
          return val;
        },
        filterType: "custom",
        customFilterListRender: (v: any) => {
          if (v[0] && v[1]) {
            return `Start Date: ${v[0]}, End Date: ${v[1]}`;
          } else if (v[0]) {
            return `Start Date: ${v[0]}`;
          } else if (v[1]) {
            return `End Date: ${v[1]}`;
          }
          return false;

        },
        filterOptions: {
          logic(date: any, filters: any) {
            var from: any;
            var to: any;
            var check = new Date(date);
            from = new Date(filters[0]);
            to = new Date(filters[1]);
            from.setDate(from.getDate() + 1);
            to.setDate(to.getDate() + 1);
            from = new Date(from).setHours(0, 0, 0, 0);
            to = new Date(to).setHours(23, 59, 59, 59);

            if (filters[0] && filters[1] && check >= to && check <= from) {
              return true;
            } else if (filters[0] && check >= to) {
              return true;
            } else if (filters[1] && check <= from) {
              return true;
            }
            return false;
          },
          display: displayDate
        },

      },
    },
    {
      name: "apvJsonBody.market.name",
      label: "Market",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val = apvData[dataIndex].apvJsonBody.market.name;
          return val;
        },
      },
    },
    {
      name: "apvJsonBody.modelSeries.name",
      label: "Model Series",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val = apvData[dataIndex].apvJsonBody.modelSeries.name;
          return val;
        },
      },
    },
    {
      name: "apvJsonBody.SALES_NAME_VEHICLE_TYPE",
      label: "Sales Name",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val = apvData[dataIndex].apvJsonBody.SALES_NAME_VEHICLE_TYPE;
          return val;
        },
      },
    },
    {
      name: "apvJsonBody.model.name",
      label: "Vehicle Model Designation",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val = apvData[dataIndex].apvJsonBody.model.name;
          return val;
        },
      },
    },
    {
      name: "apvJsonBody.powertrainValue",
      label: "Powertrain",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val = apvData[dataIndex].apvJsonBody.powertrainValue;
          return val;
        },
      },
    },
    {
      name: "apvJsonBody.transmission.name",
      label: "Transmission",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val = apvData[dataIndex].apvJsonBody.transmission.name;
          return val;
        },
      },
    },
    {
      name: "apvJsonBody.TRANSMISSION_PROJECT",
      label: "Transmission Project",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val = apvData[dataIndex].apvJsonBody.TRANSMISSION_PROJECT;
          return val;
        },
      },
    },
    {
      name: "apvJsonBody.edrive.name",
      label: "E-drive Engine",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val = apvData[dataIndex].apvJsonBody.edrive.name;
          return val;
        },
      },
    },
    {
      name: "apvJsonBody.edrivePower",
      label: "Power (E-Drive)",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val = apvData[dataIndex].apvJsonBody.edrivePower;
          return val;
        },
      },
    },
    {
      name: "apvJsonBody.HV_BATTERIES",
      label: "HV-BATTERY",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val = apvData[dataIndex].apvJsonBody.HV_BATTERIES;
          return val;
        },
      },
    },
    {
      name: "apvJsonBody.steeringType.name",
      label: "Steering",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val = apvData[dataIndex].apvJsonBody.steeringType.name;
          return val;
        },
      },
    },
    {
      name: "apvJsonBody.emissionTechnology",
      label: "Emission Technology",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val = apvData[dataIndex].apvJsonBody.emissionTechnology;
          return val;
        },
      },
    },
    {
      name: "apvJsonBody.AV_EXHAUST_CONFIGURATION_COMBUSTION",
      label: "Exhaust Configuration Combustion",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val =
            apvData[dataIndex].apvJsonBody.AV_EXHAUST_CONFIGURATION_COMBUSTION;
          return val;
        },
      },
    },
    {
      name: "apvJsonBody.AV_TEST_CYCLE",
      label: "Test Cycle",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val = apvData[dataIndex].apvJsonBody.AV_TEST_CYCLE;
          return val;
        },
      },
    },
    {
      name: "apvJsonBody.AV_ADDITIONAL_TEST_METHOD",
      label: "Additional Test Method",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val = apvData[dataIndex].apvJsonBody.AV_ADDITIONAL_TEST_METHOD;
          return val;
        },
      },
    },
    {
      name: "apvJsonBody.AV_EXHAUST_CODE",
      label: "Exhaust Code",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val = apvData[dataIndex].apvJsonBody.AV_EXHAUST_CODE;
          return val;
        },
      },
    },
    {
      name: "apvJsonBody.SALES_END_MV",
      label: "End of production",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val = apvData[dataIndex].apvJsonBody.SALES_END_MV;
          return val;
        },
      },
    },
    {
      name: "apvJsonBody.ADDITIONAL_TECHNOLOGIES_APV_HIDDEN",
      label: "Additional Technologies (APV)",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val =
            apvData[dataIndex].apvJsonBody.ADDITIONAL_TECHNOLOGIES_APV_HIDDEN;
          return val;
        },
      },
    },
    {
      name: "apvJsonBody.MV_ASSEMBLY_SITES_WITH_DATES",
      label: "Assembly Sites (MV)",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val = apvData[dataIndex].apvJsonBody.MV_ASSEMBLY_SITES_WITH_DATES;
          return val;
        },
      },
    },
    {
      name: "apvJsonBody.comment",
      label: "Comment",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val = apvData[dataIndex].apvJsonBody.comment;
          return val;
        },
      },
    },
  ];

  if (location.pathname == "/clusterOverview/clusterDetails") {
    let technicalModelYear = {
      name: "apvJsonBody.technicalModelYear",
      label: "Technical Model Year",
      options: {
        filter: true,
        sort: true,
        customBodyRenderLite: (dataIndex: any) => {
          let val = apvData[dataIndex].apvJsonBody.technicalModelYear;
          return val;
        },
      },
    };
    columns.splice(2, 0, technicalModelYear);
  }
  const paginationHandlerCallback = () => { };
  // coment as this code need in future for pre filter
  // const Prefilter = () => (
  //   <Tooltip disableFocusListener title="Pre Filter">
  //     <IconButton  onClick={(e) => apvFilterOp.current.toggle(e)}>
  //       < FilterAltIcon/>
  //     </IconButton>
  //   </Tooltip>
  // );
  const openClusterAssociation = () => {
    setTemplateData(templateDataData);
    setModal(true);
  };

  const SelectedRows = () => {
    return (
      <div className={"custom-toolbar-select"}>
        {props.detail && props.detail?.details?.type == "MODELYEAR" ? (
          <Tooltip title={"Assign to cluster"}>
            <IconButton onClick={openClusterAssociation}>
              <GridOnIcon />
            </IconButton>
          </Tooltip>
        ) : (
          <span></span>
        )}
        <Tooltip title={"Comment"}>
          <IconButton onClick={openMultiCommentDialog}>
            <ForumRoundedIcon />
          </IconButton>
        </Tooltip>
      </div>
    );
  };

  const handleRowClick = (rowData: any, rowMeta: any) => {
    let dataToState: any = [];
    let rowClick = apvData[rowMeta.dataIndex].apvId;
    dataToState.push(rowClick);
    rowData = dataToState;
    setSelectedRecords(rowData);
  };

  const options: any = {
    fixedHeader: true,
    fixedSelectColumn: false,
    filterType: "dropdown",
    tableBodyHeight: "500px",
    // coment customToolbar for now as this code related to prefilter.
    customToolbar: AddAdditonalAttribute,
    draggableColumns: {
      enabled: true,
    },
    enableNestedDataAccess: ".",
    print: false,
    download: false,
    responsive: "standard",
    rowsPerPage: basicRows,
    selection: { selectedRecords },
    onRowClick: handleRowClick,
    onRowsSelect: (rowsSelected: any, allRows: any) => {
      const dataToState = allRows.map((item: any) => {
        return apvData[item.dataIndex].apvId;
      });
      const dataToRow = allRows.map((item: any) => {
        return apvData[item.dataIndex];
      });
      rowsSelected = dataToState;
      setSelectedRecords(rowsSelected);
      setSelectedApvs(dataToRow);
    },
    customToolbarSelect: SelectedRows,
    customFooter: (changeRowsPerPage: any) => {
      return (
        <Pagination
          page={currentPage}
          rowsPerPage={basicRows}
          count={metaDataa && metaDataa.totalRecords}
          changePage={handlePageChange}
          changeRowsPerPage={changeRowsPerPage}
          paginationHandler={paginationHandlerCallback}
        />
      );
    },
  };

  

            return (
              <>
                {/* this code is for prefilter */}
                {/* <OverlayPanel className='overlay' ref={apvFilterOp} showCloseIcon dismissable>
        <APVOverviewPreFilter
            parentToChild={isFilterOverlay}
            onfetchAVP={fetchAVP}
          />
      </OverlayPanel> */}
      <Dialog
      open={openModal}
      fullWidth={true}
      maxWidth="xs"
      className='p-fluid'
    >
      <DialogTitle className="dialogtitle" id="alert-dialog-title">
        <div>{"Add market Specific Attribute"}</div>
        <div className="pointer" onClick={closeAddAttributeDialog}><CloseIcon /></div>
      </DialogTitle>
      <DialogContent className="dialogContent">
        <TextField
          fullWidth
          id="outlined-basic"
          label="Add Market Specific Attribute"
          variant="outlined"
          value={attributeValue}
          disabled={attribute}
          onChange={(e) => setAttributeValue(e.target.value)} />
          <p className="or">OR</p>

        <FormControl sx={{ m: 0, minWidth: 120 }} size="medium" fullWidth={true}>
          <InputLabel id="demo-select-small">Other Attributes</InputLabel>
          <Select
            labelId="demo-select-small"
            id="demo-select-small"
            value={attribute}
            disabled={attributeValue.length>0}
            label="Other Attributes"
            onChange={(e) => setAttribute(e.target.value)} 
            fullWidth={true}
          >
            {marketAttributes.map((option: any, index: number) => (
              <MenuItem
                key={index}
                value={option}>

                {option.en}
              </MenuItem>
            )
            )}
          </Select>
        </FormControl>


      </DialogContent>
      <DialogActions className="dialog-footer">
        <Button variant="contained" className="additoinalAttributeForMarket" size="small" onClick={saveAttributes}>Confirm</Button>
        <Button variant="contained" className="additoinalAttributeForMarket" size="small" background-color="primary" onClick={closeAddAttributeDialog} >
          Cancel
        </Button>
      </DialogActions>

    </Dialog>
                <MUIDataTable
                  title
                  data={apvData !== null && apvData}
                  columns={columns}
                  options={options}
                />

                <CreateNewCluster
                  IsModalOpened={isModalOpen}
                  onCloseModal={handleCloseModal}
                  outputFromModal={onSubmitCreateCluster}
                  data={templateDataData}
                />
                <Dialog
                  open={commentDialog}
                  onClose={hideDialog}
                // aria-labelledby="alert-dialog-title"
                // aria-describedby="alert-dialog-description"
                >
                  <DialogTitle id="alert-dialog-title">
                    {translate("add_comment")}
                  </DialogTitle>
                  <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                      <TextareaAutosize
                        style={{ width: 400, height: 150 }}
                        value={commnetValue}
                        onChange={(e) => setCommentValue(e.target.value)}
                      />
                    </DialogContentText>
                  </DialogContent>
                  <DialogActions>
                    {/* <Button
            label={translate("cancel")}
            icon="pi pi-times"
            className="p-button-raised p-button-primary"
            onClick={hideDialog}
          ></Button>
          <Button
            label={translate("save")}
            icon="pi pi-check"
            disabled={!commnetValue}
            onClick={
              location.pathname == "/clusterOverview/clusterDetails"
                ? saveClusterComments
                : saveCommnets
            }
          ></Button> */}
                  </DialogActions>
                </Dialog>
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
              </>
            );
          };
        export default APVOverviewNew;