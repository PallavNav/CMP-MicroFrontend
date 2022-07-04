/** @format */
/**
 * @author Tanuja
 * @Refactored Nav Pallav (From .js to .tsx)
 * @description APV overview goes here
 */

 import React, { useState, useEffect, useRef } from "react";
 import { useNavigate } from "react-router";
 import { DataTable } from "primereact/datatable";
 import { FilterMatchMode, FilterOperator } from "primereact/api";
 import { Paginator } from "primereact/paginator";
 import { Column } from "primereact/column";
 import { Button } from "primereact/button";
 import { InputText } from "primereact/inputtext";
 import { InputTextarea } from "primereact/inputtextarea";
 import { MultiSelect } from "primereact/multiselect";
 import { Calendar } from "primereact/calendar";
 import axios from "axios";
 import { Dialog } from "primereact/dialog";
 import * as utils from "../../environments/environment";
 import { useLocation } from "react-router-dom";
 import ClusterData from "../../assets/json/clusterData.json";
 import MarketSpecificAttribute from "../../assets/json/marketSpecificAttribute.json";
 import "primeicons/primeicons.css";
 import "primereact/resources/themes/md-light-indigo/theme.css";
 import "primereact/resources/primereact.css";
 import "../../index.scss";
 import "./dataTables.scss";
 import { useTranslation } from "react-i18next";
 import Loader from "../../components/loader/Loader";
 import ShowNotification from "../../components/alerts/Alert";
 import {formatDate} from "../../utils/formatDate";
 import CreateNewCluster from "../../pages/createNewCluster/CreateNewCluster";
 import { MenuItem, TextField } from "@mui/material";
 const baseURL = utils.baseURL;
 
 const DataTables = (props:any) => {
     const { t: translate, i18n } = useTranslation();
     let emptyComment = {
         comment: "",
     };
 
     let commentPayloadObj = null;
 
     let navigate = useNavigate();
     let location = useLocation();
     const props_additional_attribute = props.additionalAttribute;
     let props_additionalAttributeValue:any=props.additionalAttributeValue;
     const [apvData, setApvData] = useState<any>(null);
     const [showAlert, setShowAlert] = useState(false);
     const [selectedApvs, setSelectedApvs] = useState<any>(null);
     const [expandedRows, setExpandedRows] = useState<any>(null);
     const [apvHistory, setApvHistory] = useState<any>(null);
     const [showMore, setShowMore] = useState<any>(null);
     const [apvDataHistory_UI, setApvDataHistory] = useState<any>(null);
     const [globalFilterValue, setGlobalFilterValue] = useState("");
     const [loading, setLoading] = useState(true);
     const [isModalOpen, setModal] = useState(false);
     const [commentDialog, setCommentDialog] = useState(false);
     const [comments, setComments] = useState(emptyComment);
     const [submitted, setSubmitted] = useState(false);
     const [commnetValue, setCommentValue] = useState("");
     const [attributeValue, setAttributeValue] = useState("");
     const [attribute, setAttribute] = useState<any>();
     const [textarea, setTextarea] = useState(false);
     const [dropdown, setDropdown] = useState(false);
     const [openModal, setOpenModal] = useState(false);
     const [apvListData, setApvListDataa] = useState(null);
     const [metaDataa, setMetaDataa] = useState<any>(null);
     const [selectedRecords, setSelectedRecords] = useState<any>(null);
     const [error, setError] = React.useState(null);
     const [marketLaunch, setMarketLaunch] = useState<any[]>([]);
     const [market, setMarket] = useState<any[]>([]);
     const [technicalModelYear, setTechnicalModelYear] = useState<any[]>([]);
     const [modelSeries, setModelSeries] = useState<any[]>([]);
     const [salesNameVehicleType, setSalesNameVehicleType] = useState<any[]>([]);
     const [modelName, setModelName] = useState<any[]>([]);
     const [powertrainValue, setPowertrainValue] = useState<any[]>([]);
     const [transmissionName, setTransmissionName] = useState<any[]>([]);
     const [transmissionProject, settransmissionProject] = useState<any[]>([]);
     const [edriveName, setEdriveName] = useState<any[]>([]);
     const [edrivePower, setEdrivePower] = useState<any[]>([]);
     const [steeringType, setSteeringType] = useState<any[]>([]);
     const [emissionTechnology, setEmissionTechnology] = useState<any[]>([]);
     const [avCombustion, setAvCombustion] = useState<any[]>([]);
     const [avTestCycle, setavTestCycle] = useState<any[]>();
     const [avAddtionalTestMethod, setAvAddtionalTestMethod] = useState<any[]>(
         []
     );
     const [salesEndMv, setsalesEndMv] = useState<any[]>([]);
     const [addtionalTechnologies, setAddtionalTechnologies] = useState<any[]>(
         []
     );
     const [mvAssemblysiteDate, setMvAssemblysiteDate] = useState<any[]>([]);
     const [avExhaustCode, setAvExhaustCode] = useState<any[]>([]);
     const apvFilterOp: any = useRef(null);
     const [apvStatus, setApvStatus] = useState<any[]>([]);
     const [mopf, setMOPF] = useState<any>();
     const [isFilterOverlay, setIsFilterOverlay] = useState(true);
     const [pagenum,setPageNum] = useState(0);
     const [hvBattery,setHVBattery] = useState<any[]>([]);
     const [filters, setFilters] = useState({
         global: { value: null, matchMode: FilterMatchMode.CONTAINS },
         "apvJsonBody.market.name": {
             value: null,
             matchMode: FilterMatchMode.IN,
         },
         "apvJsonBody.technicalModelYear.name": {
            value: null,
            matchMode: FilterMatchMode.IN,
        },
         "apvJsonBody.modelSeries.name": {
             value: null,
             matchMode: FilterMatchMode.IN,
         },
         "apvJsonBody.salesNameVehicleType": {
             value: null,
             matchMode: FilterMatchMode.IN,
         },
         "apvJsonBody.model.name": {
             value: null,
             matchMode: FilterMatchMode.IN,
         },
         "apvJsonBody.powertrainValue": {
             value: null,
             matchMode: FilterMatchMode.IN,
         },
         "apvJsonBody.transmission.name": {
             value: null,
             matchMode: FilterMatchMode.IN,
         },
         "apvJsonBody.TRANSMISSION_PROJECT": {
             value: null,
             matchMode: FilterMatchMode.IN,
         },
         "apvJsonBody.edrive.name": {
             value: null,
             matchMode: FilterMatchMode.IN,
         },
         "apvJsonBody.edrivePower": {
             value: null,
             matchMode: FilterMatchMode.IN,
         },
         "apvJsonBody.steeringType.name": {
             value: null,
             matchMode: FilterMatchMode.IN,
         },
         "apvJsonBody.emissionTechnology": {
             value: null,
             matchMode: FilterMatchMode.IN,
         },
         "apvJsonBody.AV_EXHAUST_CONFIGURATION_COMBUSTION": {
             value: null,
             matchMode: FilterMatchMode.IN,
         },
         "apvJsonBody.AV_TEST_CYCLE": {
             value: null,
             matchMode: FilterMatchMode.IN,
         },
         "apvJsonBody.AV_ADDITIONAL_TEST_METHOD": {
             value: null,
             matchMode: FilterMatchMode.IN,
         },
         "apvJsonBody.AV_EXHAUST_CODE": {
             value: null,
             matchMode: FilterMatchMode.IN,
         },
         "apvJsonBody.SALES_END_MV": {
             operator: FilterOperator.AND,
             constraints: [{ value: null, matchMode: FilterMatchMode.DATE_IS }],
         },
         "apvJsonBody.ADDITIONAL_TECHNOLOGIES_APV_HIDDEN": {
             value: null,
             matchMode: FilterMatchMode.IN,
         },
         "apvJsonBody.MV_ASSEMBLY_SITES_WITH_DATES": {
             value: null,
             matchMode: FilterMatchMode.IN,
         },
         "apvJsonBody.MARKET_LAUNCH": {
             operator: FilterOperator.AND,
             constraints: [{ value: null, matchMode: FilterMatchMode.DATE_IS }],
         },
         "apvJsonBody.AV_DECISION_STATUS": {
             value: null,
             matchMode: FilterMatchMode.IN,
         },
         "apvJsonBody.MOPF": {
             operator: FilterOperator.AND,
             constraints: [{ value: null, matchMode: FilterMatchMode.DATE_IS }],
         },
         "apvJsonBody.HV_BATTERIES": {
            value: null,
            matchMode: FilterMatchMode.IN,
        },
     });
     const [currentPage, setCurrentPage] = useState(0);
     const [basicFirst, setBasicFirst] = useState(0);
     const [basicRows, setBasicRows] = useState(100);
     const [templateDataData, setTemplateData] = useState<any>({
        title: "Assign Cluster",
        clusterSectionToDisplay: "ASSIGN_CLUSTER",
        viewDetails: "APV_OVERVIEW",
        data: "",
    });
     const [dataToDisplay, setDataToDisplay] = useState({
         "title": '',
         "message": '',
         "severity": '',
         "notificationCount":''
     });

     const marketAttributes = MarketSpecificAttribute['marketAttribute'];
 
     const handleAlertClose = () => {
         setShowAlert(false);
     }

     const openAddAttributeDialog = () => {
        setTextarea(false);
        setDropdown(false);
        setOpenModal(true);
     };

     const closeAddAttributeDialog = () => {
        setAttribute("");
        setAttributeValue("");
        setOpenModal(false);
     }

     const handleAttributeValueChange = (event: any) => {
        setAttribute(event.target.value);
    }
 
     const handlePageChange = (event: any) => {
         setBasicFirst(event.first);
         setBasicRows(event.rows);
         setCurrentPage(event.page);
         setLoading(true);
         let pageNumber: number = event.page;
         setPageNum(pageNumber)
         props.handlePageChange(pageNumber)
     };
 
     const fetchAVP = async (pageNumber: any) => {
       setLoading(true);
       let metaDataa: any = props.apvRes.metadata;
       let finalapvData=props.apvRes;
       let apvlist = props.apvRes.data;
                 setMetaDataa(metaDataa);
                 axios
                     .get(baseURL + `cluster/${props.clusterId}/fetchApvComments`)
                     .then((commentData) => {
                         setLoading(false);
                         setApvListDataa(apvlist);
                         props.apvRes.data.forEach((item: any) => {
                             item.apvJsonBody.MARKET_LAUNCH = new Date(
                                 item.apvJsonBody.MARKET_LAUNCH
                             );
                             item.apvJsonBody.sales_END_MV = formatDate(
                                 item.apvJsonBody.sales_END_MV
                             );
                             item.apvJsonBody.av_SALES_END = formatDate(
                                 item.apvJsonBody.av_SALES_END
                             );
                             item.apvJsonBody.SALES_END_MV = new Date(
                                 item.apvJsonBody.SALES_END_MV
                             );
                             item.apvJsonBody.AV_SALES_END = formatDate(
                                 item.apvJsonBody.AV_SALES_END
                             );
                             item.apvJsonBody.MOPF = item.apvJsonBody.MOPF
                             ? new Date(item.apvJsonBody.MOPF)
                             : null
                         });
                         setApvListDataa(props.apvRes.data);
                         bindComment(props.apvRes.data, commentData.data);
                     })
                     .catch((error) => {
                         setError(error.message);
                     });
          
     };
     useEffect(() => {
         fetchAVP(pagenum);
         assignAPVToClusterDetails();
        }, [props.apvRes]);
 
        const getExistingClusterList = () => {
            return axios.get(baseURL + "cluster/list");
        };
    
        const getAttributeToCreateCluster = () => {
            return axios.get(baseURL + "cluster/attributes/values");
        };
    
        const assignAPVToClusterDetails = async () => {
            try {
                await Promise.all([
                    getAttributeToCreateCluster(),
                    getExistingClusterList(),
                ]).then((response: any) => {
                    response[0].data["existingClusterName"] = response[1].data;
                    response[0].data["existingClusterName"] =  response[0].data["existingClusterName"].filter((ele:any)=>{
                        return ele.details.type == 'MARKET'
                    })
                    setTemplateData({
                        ...templateDataData,
                        ["data"]: response[0].data,
                    });
                });
            } catch {
                throw Error("Promise failed");
            }
        };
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
         setModelSeries(
             getUniqueList(
                 apvList.map((item: any) => item.apvJsonBody.modelSeries.name)
             )
         );
         setSalesNameVehicleType(
             getUniqueList(
                 apvList.map(
                     (item: any) => item.apvJsonBody.salesNameVehicleType
                 )
             )
         );
         setModelName(
             getUniqueList(
                 apvList.map((item: any) => item.apvJsonBody.model.name)
             )
         );
         setTechnicalModelYear(
            getUniqueList(
                apvList.map((item: any) => item.apvJsonBody.technicalModelYear.name)
            )
        );
         setPowertrainValue(
             getUniqueList(
                 apvList.map((item: any) => item.apvJsonBody.powertrainValue)
             )
         );
         setTransmissionName(
             getUniqueList(
                 apvList.map((item: any) => item.apvJsonBody.transmission.name)
             )
         );
         settransmissionProject(
             getUniqueList(
                 apvList.map(
                     (item: any) => item.apvJsonBody.TRANSMISSION_PROJECT
                 )
             )
         );
         setEdriveName(
             getUniqueList(
                 apvList.map((item: any) => item.apvJsonBody.edrive.name)
             )
         );
         setEdrivePower(
             getUniqueList(
                 apvList.map((item: any) => item.apvJsonBody.edrivePower)
             )
         );
         setSteeringType(
             getUniqueList(
                 apvList.map((item: any) => item.apvJsonBody.steeringType.name)
             )
         );
         setEmissionTechnology(
             getUniqueList(
                 apvList.map((item: any) => item.apvJsonBody.emissionTechnology)
             )
         );
         setAvCombustion(
             getUniqueList(
                 apvList.map(
                     (item: any) =>
                         item.apvJsonBody.AV_EXHAUST_CONFIGURATION_COMBUSTION
                 )
             )
         );
         setavTestCycle(
             getUniqueList(
                 apvList.map((item: any) => item.apvJsonBody.AV_TEST_CYCLE)
             )
         );
         setAvAddtionalTestMethod(
             getUniqueList(
                 apvList.map(
                     (item: any) => item.apvJsonBody.AV_ADDITIONAL_TEST_METHOD
                 )
             )
         );
         setAvExhaustCode(
             getUniqueList(
                 apvList.map((item: any) => item.apvJsonBody.AV_EXHAUST_CODE)
             )
         );
         setsalesEndMv(
             getUniqueList(
                 apvList.map((item: any) => item.apvJsonBody.SALES_END_MV)
             )
         );
         setAddtionalTechnologies(
             getUniqueList(
                 apvList.map(
                     (item: any) =>
                         item.apvJsonBody.ADDITIONAL_TECHNOLOGIES_APV_HIDDEN
                 )
             )
         );
         setMvAssemblysiteDate(
             getUniqueList(
                 apvList.map(
                     (item: any) => item.apvJsonBody.MV_ASSEMBLY_SITES_WITH_DATES
                 )
             )
         );
         setMarketLaunch(
             getUniqueList(
                 apvList.map((item: any) => item.apvJsonBody.MARKET_LAUNCH)
             )
         );
         setMarket(
             getUniqueList(
                 apvList.map((item: any) => item.apvJsonBody.market.name)
             )
         );
         setApvStatus(
             getUniqueList(
                 apvList.map((item: any) => item.apvJsonBody.AV_DECISION_STATUS)
             )
         );
         setMOPF(
             getUniqueList(apvList.map((item: any) => item.apvJsonBody.MOPF))
         );
         setHVBattery(
            getUniqueList(apvList.map((item: any) => item.apvJsonBody.HV_BATTERIES))
        );
     };
 
     const getUniqueList = (arr: any) => {
        let nonEmpty = arr.filter( (el:any)=> {
            return el != null && el != "" && el!=undefined;
          });
         return [...new Set(nonEmpty)] 
        };
 
     const onGlobalFilterChange = (e: any) => {
         const value = e.target.value;
         let _filters = { ...filters };
         _filters["global"].value = value;
 
         setFilters(_filters);
         setGlobalFilterValue(value);
     };
 
      const handleCloseModal = (event: any, data: any) => {
         setModal(false);
     };
 
    const saveCommnets = () => {
         let apvIds: any = [];
         if (selectedRecords.length) {
             selectedRecords.forEach((element: any) => {
                apvIds.push(element.apvId)
             });
           } else {
            apvIds.push(selectedRecords.apvId)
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
                     "title": 'Success',
                     "message": "Comment Saved successfully!",
                     "severity": "success",
                     "notificationCount": "1"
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
            }), wippsHeaderfinalarray = [...wippsHeader, ...props_additional_attribute],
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

    }
     const openMultiCommentDialog = () => {
         setSelectedRecords(selectedApvs);
         setComments(emptyComment);
         setSubmitted(false);
         setCommentDialog(true);
     };
 
     const openSingleCommentDialog = (rowData: any) => {
         setSelectedRecords(rowData);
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

     const openClusterAssociation = () => {
        setTemplateData(templateDataData);
        setModal(true);
    };
 
     const commentDialogFooter = (
         <React.Fragment>
             <Button
                 label='Cancel'
                 icon='pi pi-times'
                 className='p-button-raised p-button-primary'
                 onClick={hideDialog}
             />
             <Button
                 label='Save'
                 icon='pi pi-check'
                 disabled={!commnetValue||commnetValue.length>2048}
                 className='p-button-raised p-button-success'
                 onClick={saveCommnets}
             />
         </React.Fragment>
     );

     const attributeDialogFooter = (
        <React.Fragment>
            <Button
                label='Confirm'
                className='p-button-raised p-button-success'
                onClick={saveAttributes}
                disabled={attributeValue.length === 0 && !attribute}
            />
            <Button
                label='Cancel'
                className='p-button-raised p-button-primary'
                onClick={closeAddAttributeDialog}
            />
        </React.Fragment>
    );
     const renderHeader = () => {
         return (
             <div>
                <div className='flex justify-content-between align-items-right align-right'>
                 <span className='p-input-icon-left'>
                         <i className='pi pi-search' />
                         <InputText
                             value={globalFilterValue}
                             onChange={onGlobalFilterChange}
                             placeholder='Search'
                         />
                     </span>
                     
                    {props.detail && props.detail?.details?.type == "MODELYEAR"? <Button
                        type='button'
                        icon='pi pi-plus-circle'
                        label='Assign to Cluster'
                        className='p-button-success p-icon-right'
                        onClick={openClusterAssociation}
                        disabled={
                            (!selectedApvs && selectedApvs === null) ||
                            selectedApvs.length === 0
                        }
                    ></Button>:<span></span>}  
                    
                    <Button
                        style={props.clustertype === "MARKET" ? { display: '' } : { display: 'none' }}
                        type='button'
                        icon='pi pi-plus-circle'
                        label='Add Attributes'
                        onClick={openAddAttributeDialog}
                        className='p-button-success p-icon-right'
                    ></Button>
                     <Button
                         type='button'
                         icon='pi pi-pencil'
                         label='Add Comment'
                         onClick={openMultiCommentDialog}
                         className='p-button-success'
                         disabled={
                             (!selectedApvs && selectedApvs === null) ||
                             selectedApvs.length === 0
                         }
                     ></Button>
                    
                  
                 </div>
             </div>
         );
     };
     const dateBodyTemplate = (rowData: any, options: any) => {
         let colData;
         switch (options.field) {
             case "apvJsonBody.MARKET_LAUNCH":
                 colData = rowData.apvJsonBody.MARKET_LAUNCH;
                 break;
             case "apvJsonBody.MOPF":
                 colData = rowData.apvJsonBody.MOPF;
                 break;
             case "apvJsonBody.SALES_END_MV":
                 colData = rowData.apvJsonBody.SALES_END_MV;
                 break;
             case "AV_SALES_END":
                 colData = rowData.apvJsonBody.AV_SALES_END;
                 break;
             default:
         }
         return formatDate(colData);
     };
 
     const dateFilterTemplate = (options: any) => {
         return (
             <Calendar
                 value={options.value}
                 onChange={(e: any) =>
                     options.filterCallback(e.value, options.index)
                 }
                 dateFormat='dd.mm.yy'
                 placeholder='dd.mm.yy'
             />
         );
     };
 
     const activityBodyTemplate = (rowData: any) => {
         return (
             <Button
                 type='button'
                 onClick={(e) => openSingleCommentDialog(rowData)}
                 className='p-button-raised p-button-success p-button-rounded btnSinglecomment'
                 icon='pi pi-pencil'
             ></Button>
         );
     };
     const columnFilter = (colValue: any) => {
         let columnVar;
         switch (colValue.field) {
             case "apvJsonBody.AV_DECISION_STATUS":
                 columnVar = apvStatus;
                 break;
             case "apvJsonBody.MOPF":
                 columnVar = mopf;
                 break;
             case "apvJsonBody.MARKET_LAUNCH":
                 columnVar = marketLaunch;
                 break;
             case "apvJsonBody.market.name":
                 columnVar = market;
                 break;
             case "apvJsonBody.modelSeries.name":
                 columnVar = modelSeries;
                 break;
             case "apvJsonBody.salesNameVehicleType":
                 columnVar = salesNameVehicleType;
                 break;
             case "apvJsonBody.model.name":
                 columnVar = modelName;
                 break;
            case "apvJsonBody.technicalModelYear.name":
                 columnVar = technicalModelYear;
                 break;
             case "apvJsonBody.powertrainValue":
                 columnVar = powertrainValue;
                 break;
             case "apvJsonBody.transmission.name":
                 columnVar = transmissionName;
                 break;
             case "apvJsonBody.TRANSMISSION_PROJECT":
                 columnVar = transmissionProject;
                 break;
             case "apvJsonBody.edrive.name":
                 columnVar = edriveName;
                 break;
             case "apvJsonBody.edrivePower":
                 columnVar = edrivePower;
                 break;
             case "apvJsonBody.steeringType.name":
                 columnVar = steeringType;
                 break;
             case "apvJsonBody.emissionTechnology'":
                 columnVar = emissionTechnology;
                 break;
             case "apvJsonBody.AV_EXHAUST_CONFIGURATION_COMBUSTION":
                 columnVar = avCombustion;
                 break;
             case "apvJsonBody.AV_TEST_CYCLE":
                 columnVar = avTestCycle;
                 break;
             case "apvJsonBody.AV_ADDITIONAL_TEST_METHOD":
                 columnVar = avAddtionalTestMethod;
                 break;
             case "apvJsonBody.AV_EXHAUST_CODE":
                 columnVar = avExhaustCode;
                 break;
             case "apvJsonBody.SALES_END_MV":
                 columnVar = salesEndMv;
                 break;
             case "apvJsonBody.ADDITIONAL_TECHNOLOGIES_APV_HIDDEN":
                 columnVar = addtionalTechnologies;
                 break;
             case "apvJsonBody.MV_ASSEMBLY_SITES_WITH_DATES":
                 columnVar = mvAssemblysiteDate;
                 break;
             case "apvJsonBody.HV_BATTERIES" :  
                 columnVar = hvBattery;
                 break;
             default:
         }
         return columnVar;
     };
 
     const representativeFilterTemplate = (options: any) => {
         return (
             <React.Fragment>
                 <MultiSelect
                     value={options.value}
                     options={columnFilter(options)}
                     onChange={(e) => options.filterCallback(e.value)}
                     placeholder='Any'
                     className='p-column-filter'
                 />
             </React.Fragment>
         );
     };
 
     const apvHistoryData = (event: any) => {
         axios
             .get(baseURL + "fetchapvhistory/" + event.data.apvId)
             .then((response) => {
                 let apvHisData = response.data;
                 apvHisData.forEach((item: any) => {
                     item.apvJsonBody.MARKET_LAUNCH = formatDate(
                         item.apvJsonBody.MARKET_LAUNCH
                     );
                     item.apvJsonBody.sales_END_MV = formatDate(
                         item.apvJsonBody.sales_END_MV
                     );
                     item.apvJsonBody.av_SALES_END = formatDate(
                         item.apvJsonBody.av_SALES_END
                     );
                     item.apvJsonBody.SALES_END_MV = formatDate(
                         item.apvJsonBody.SALES_END_MV
                     );
                     item.apvJsonBody.AV_SALES_END = formatDate(
                         item.apvJsonBody.AV_SALES_END
                     );
                     item.apvJsonBody.MOPF = formatDate(item.apvJsonBody.MOPF);
                 });
                 setApvHistory(apvHisData);
             })
             .catch((error) => {
                 setError(error.message);
             });
 
         let dataHistory_UI =
             apvHistory.length >= 3 ? apvHistory.slice(0, 3) : apvHistory;
         setApvDataHistory(dataHistory_UI);
         let showMoreLessText = translate("show_more");
         setShowMore(showMoreLessText);
     };
 
     const toggleHistory = () => {
         let showMoreLessText =
             apvDataHistory_UI.length == 3
                 ? translate("show_less")
                 : translate("show_more");
         setShowMore(showMoreLessText);
         let dataHistory_UI =
             apvDataHistory_UI.length == 3 ? apvHistory : apvHistory.slice(0, 3);
         setApvDataHistory(dataHistory_UI);
     };
 
     
     const paginateTemplate: any = {
         layout: "CurrentPageReport FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink",
         CurrentPageReport: (options: any) => {
             return (
                 <span className='dataTable-Paginator'>
                   {translate("showing")} {options.first}  {translate("to")} {options.last}  {translate("of")}{" "}
                     {options.totalRecords}
                 </span>
             );
         },
     };


     const onSubmitCreateCluster = (data: any) => {
         let assignedCluster = {},
         createdCluster: any = {},
         clusterTypeRequest:String;

        if (data && data.clusterIds && Array.isArray(data.clusterIds)) {
            assignedCluster = {
                clusterIds: data.clusterIds,
            };
            handleAPVAssignment("ASSIGNMENT_TRANSACTION", assignedCluster);
        } else {
            let listOfAPVIDs: string[] = [];

            clusterTypeRequest = (data.clusterType['id']=== 1)? "MODELYEAR" : "MARKET";
            selectedApvs.forEach((data: any) => {
                listOfAPVIDs.push(data.apvId);
            });

            createdCluster = {
                name: data.clusterName.trim(" "),
                apvIds: selectedApvs && selectedApvs.length > 0
                            ? listOfAPVIDs
                            : null,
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
            if(location.pathname == '/clusterOverview/clusterDetails') {
                let technicalModelYear: any;
                let listOfTechnicalModelYear:any;
                selectedApvs.forEach((data: any,i:number) => {
                    technicalModelYear = data.apvJsonBody.technicalModelYear.slice(0, -1).split('(');
                    listOfTechnicalModelYear = {
                        "name" : technicalModelYear[0], 
                        "code":  technicalModelYear[1]
                    }
                });
                createdCluster.attributes.technicalModelYear = listOfTechnicalModelYear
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
                    "title": 'Success',
                    "message": "APVs assigned to newly created Cluster!",
                    "severity": "success",
                    "notificationCount": "1"
                });
                setShowAlert(true);
                setTimeout((t) => {
                    navigate("/clusterOverview");
                }, 2000);
            })
            .catch((error) => {
                let message = error.response.data.message;

                setDataToDisplay({
                    "title": 'Error',
                    "message": message,
                    "severity": "error",
                    "notificationCount": "1"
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
        selectedApvs.forEach((data: any,i:number) => {
            listOfAPVIDs.push(data.apvId);
            technicalModelYear = data.apvJsonBody.technicalModelYear.slice(0, -1).split('(');
            listOfTechnicalModelYear = {
                "name" : technicalModelYear[0], 
                "code":  technicalModelYear[1]
            }
        });
        getRequestForAPVAssignment.set("apvIds", listOfAPVIDs);
        getRequestForAPVAssignment.set("clusterIds", listOfClusterIDs);
        getRequestForAPVAssignment.set("TMY", listOfTechnicalModelYear)
        setRequestForAPVAssignment = {
            apvIds: getRequestForAPVAssignment.get("apvIds"),
            clusterIds: getRequestForAPVAssignment.get("clusterIds"),
            TMY:  getRequestForAPVAssignment.get("TMY")
        };

        axios
            .post(baseURL + "cluster/assignApvs", setRequestForAPVAssignment)
            .then((response) => {
                setModal(false);

                setDataToDisplay({
                    "title": 'Success',
                    "message": "APVs are assigned to the selected Cluster!",
                    "severity": "success",
                    "notificationCount": "1"
                });
                setShowAlert(true);
            });
    }
    
     const header = renderHeader();

     function checkFlag(event: any) {
            let flagData = event.target.className;
            if (flagData.search('text-area') > 0) {
                setTextarea(true);
            }
            else if (flagData.search('textfield_size')) {
                setDropdown(true);
            }
            else {
                setTextarea(false);
                setDropdown(false);
            }
     }

     const cellEditor = (options: any) => {
        return <InputText type="text"
            placeholder="value;code"
            value={options.value}
            onChange={(e) => options.editorCallback(e.target.value)} />;
    }
    const onCellEditComplete = (e: any) => {
    
        setSelectedRecords(selectedApvs);
        let { rowData, field, originalEvent: event } = e;
        //console.log("fieldname : ",)
        let newValue=e.newRowData[field];
        if (newValue.trim().length > 0) {
            rowData[field] = newValue;
            let ValueAndCode: any = newValue.split(";"),actualValue = ValueAndCode[0],
            actualCode = ValueAndCode[1],apvId = rowData.apvId;
            additional_attribute_api_call(apvId, actualValue, actualCode, field);
        }
    }

    function additional_attribute_api_call(apvId: any, newValue: any, code: any, field: any) {
        let payloadObj = [
            {
                apvID: apvId,
                "additionalAttribute": [
                    {
                        value: newValue,
                        code: code,
                        name: field
                    }
                ]
            }
        ];
        axios
            .post(baseURL + `cluster/${props.clusterId}/assignValueToAttributes`, payloadObj)
            .then((responseData) => {
                setDataToDisplay({
                    "title": 'Success',
                    "message": "Value Added successfully!",
                    "severity": "success",
                    "notificationCount": "1"
                });
                setShowAlert(true);
            })
            .catch((error) => {
                setError(error.message);
            });
    }

     return (
         <div className='datatable-doc-demo'>
             <div>
                 <DataTable
                     value={apvData}
                     resizableColumns
                     columnResizeMode='fit'
                     expandedRows={expandedRows}
                     onRowToggle={(e) => setExpandedRows(e.data)}
                     scrollable
                     scrollHeight='476px'
                     className='p-datatable-apvOverview'
                     header={header}
                     dataKey='apvId'
                     rowHover
                     selection={selectedApvs}
                     onSelectionChange={(e) => setSelectedApvs(e.value)}
                     onRowClick={(e) => {}}
                     filters={filters}
                     filterDisplay='menu'
                     responsiveLayout='scroll'
                     globalFilterFields={[
                         "apvJsonBody.market.name",
                         "apvJsonBody.modelSeries.name",
                         "apvJsonBody.salesNameVehicleType",
                         "apvJsonBody.model.name",
                         "apvJsonBody.technicalModelYear.name",
                         "apvJsonBody.MARKET_LAUNCH",
                         'apvJsonBody.MOPF',
                         'apvJsonBody.AV_DECISION_STATUS',
                         'apvJsonBody.steeringType.name',
                         'apvJsonBody.emissionTechnology',
                         'apvJsonBody.powertrainValue',
                         'apvJsonBody.transmission.name',
                         'apvJsonBody.TRANSMISSION_PROJECT',
                         'apvJsonBody.edrive.name',
                         'apvJsonBody.edrivePower',
                         'apvJsonBody.HV_BATTERIES',
                         'apvJsonBody.steeringType.name',
                         'apvJsonBody.emissionTechnology',
                         'apvJsonBody.AV_EXHAUST_CONFIGURATION_COMBUSTION',
                         'apvJsonBody.AV_TEST_CYCLE',
                         'apvJsonBody.AV_ADDITIONAL_TEST_METHOD',
                         'apvJsonBody.AV_EXHAUST_CODE',
                         'apvJsonBody.SALES_END_MV',
                         'apvJsonBody.ADDITIONAL_TECHNOLOGIES_APV_HIDDEN',
                         'apvJsonBody.MV_ASSEMBLY_SITES_WITH_DATES'
                     ]}
                     emptyMessage='No records found.'
                     currentPageReportTemplate='Showing {first} to {last} of {totalRecords} entries'
                 >
                     <Column
                         selectionMode='multiple'
                         className={"minWidth_6rem"}
                     ></Column>
                    
                   
                     <Column
                         field='apvJsonBody.AV_DECISION_STATUS'
                         header='DS'
                         sortable
                         filter
                         filterField='apvJsonBody.AV_DECISION_STATUS'
                         showFilterMatchModes={false}
                         filterElement={representativeFilterTemplate}
                         className={"minWidth_10rem"}
                     />
                     <Column
                         field='apvJsonBody.MOPF'
                         header='MOPF'
                         sortable
                         filter
                         filterField='apvJsonBody.MOPF'
                         showFilterMatchModes={false}
                         body={dateBodyTemplate}
                         filterElement={dateFilterTemplate}
                         className={"minWidth_10rem"}
                     />
                     <Column
                         field='apvJsonBody.MARKET_LAUNCH'
                         header='Market Launch'
                         sortable
                         filter
                         filterField='apvJsonBody.MARKET_LAUNCH'
                         showFilterMatchModes={false}
                         className={"minWidth_14rem"}
                         body={dateBodyTemplate}
                         filterElement={dateFilterTemplate}
                     />
                     <Column
                         field='apvJsonBody.market.name'
                         header='Market'
                         sortable
                         filter
                         filterField='apvJsonBody.market.name'
                         showFilterMatchModes={false}
                         className={"minWidth_10rem"}
                         filterElement={representativeFilterTemplate}
                     />
                     <Column
                         field='apvJsonBody.technicalModelYear'
                         header='Technical Model Year'
                         sortable
                         filter
                         filterField='apvJsonBody.technicalModelYear'
                         showFilterMatchModes={false}
                         className={"minWidth_15rem"}
                         filterElement={representativeFilterTemplate}
                     />
                     <Column
                         field='apvJsonBody.modelSeries.name'
                         header='Model Series'
                         sortable
                         filter
                         filterField='apvJsonBody.modelSeries.name'
                         showFilterMatchModes={false}
                         className={"minWidth_14rem"}
                         filterElement={representativeFilterTemplate}
                     />
                     <Column
                         field='apvJsonBody.salesNameVehicleType'
                         header='Sales Name'
                         sortable
                         filter
                         filterField='apvJsonBody.salesNameVehicleType'
                         showFilterMatchModes={false}
                         className={"minWidth_14rem"}
                         filterElement={representativeFilterTemplate}
                     />
                     <Column
                         field='apvJsonBody.model.name'
                         header='Vehicle Model Designation'
                         sortable
                         filter
                         filterField='apvJsonBody.model.name'
                         showFilterMatchModes={false}
                         className={"minWidth_21rem"}
                         filterElement={representativeFilterTemplate}
                     />
                     <Column
                         field='apvJsonBody.powertrainValue'
                         header='Powertrain'
                         sortable
                         filter
                         filterField='apvJsonBody.powertrainValue'
                         showFilterMatchModes={false}
                         filterElement={representativeFilterTemplate}
                         className={"minWidth_14rem"}
                     />
                     <Column
                         field='apvJsonBody.transmission.name'
                         header='Transmission'
                         sortable
                         filter
                         filterField='apvJsonBody.transmission.name'
                         showFilterMatchModes={false}
                         filterElement={representativeFilterTemplate}
                         className={"minWidth_14rem"}
                     />
                     <Column
                         field='apvJsonBody.TRANSMISSION_PROJECT'
                         header='Transmission Project'
                         sortable
                         filter
                         filterField='apvJsonBody.TRANSMISSION_PROJECT'
                         showFilterMatchModes={false}
                         filterElement={representativeFilterTemplate}
                         className={"minWidth_15rem"}
                     />
                     <Column
                         field='apvJsonBody.edrive.name'
                         header='E-drive Engine'
                         sortable
                         filter
                         filterField='apvJsonBody.edrive.name'
                         showFilterMatchModes={false}
                         className={"minWidth_14rem"}
                         filterElement={representativeFilterTemplate}
                     />
                     <Column
                         field='apvJsonBody.edrivePower'
                         header='Power (E-Drive)'
                         sortable
                         filter
                         filterField='apvJsonBody.edrivePower'
                         showFilterMatchModes={false}
                         filterElement={representativeFilterTemplate}
                         className={"minWidth_14rem"}
                     />
                     <Column
                        field='apvJsonBody.HV_BATTERIES'
                        header='HV-BATTERY'
                        sortable
                        filter
                        filterField='apvJsonBody.HV_BATTERIES'
                        showFilterMatchModes={false}
                        filterElement={representativeFilterTemplate}
                        className={"minWidth_14rem"}
                     />
                     <Column
                         field='apvJsonBody.steeringType.name'
                         header='Steering'
                         sortable
                         filter
                         filterField='apvJsonBody.steeringType.name'
                         showFilterMatchModes={false}
                         filterElement={representativeFilterTemplate}
                         className={"minWidth_10rem"}
                     />
                     <Column
                         field='apvJsonBody.emissionTechnology'
                         header='Emission Technology'
                         sortable
                         filter
                         filterField='apvJsonBody.emissionTechnology'
                         showFilterMatchModes={false}
                         filterElement={representativeFilterTemplate}
                         className={"minWidth_15rem"}
                     />
                     <Column
                         field='apvJsonBody.AV_EXHAUST_CONFIGURATION_COMBUSTION'
                         header='Exhaust Configuration Combustion'
                         sortable
                         filter
                         filterField='apvJsonBody.AV_EXHAUST_CONFIGURATION_COMBUSTION'
                         showFilterMatchModes={false}
                         filterElement={representativeFilterTemplate}
                         className={"minWidth_23rem"}
                     />
                     <Column
                         field='apvJsonBody.AV_TEST_CYCLE'
                         header='Test Cycle'
                         sortable
                         filter
                         filterField='apvJsonBody.AV_TEST_CYCLE'
                         showFilterMatchModes={false}
                         filterElement={representativeFilterTemplate}
                         className={"minWidth_14rem"}
                     />
                     <Column
                         field='apvJsonBody.AV_ADDITIONAL_TEST_METHOD'
                         header='Additional Test Method'
                         sortable
                         filter
                         filterField='apvJsonBody.AV_ADDITIONAL_TEST_METHOD'
                         showFilterMatchModes={false}
                         filterElement={representativeFilterTemplate}
                         className={"minWidth_15rem"}
                     />
                     <Column
                         field='apvJsonBody.AV_EXHAUST_CODE'
                         header='Exhaust Code'
                         sortable
                         filter
                         filterField='apvJsonBody.AV_EXHAUST_CODE'
                         showFilterMatchModes={false}
                         filterElement={representativeFilterTemplate}
                         className={"minWidth_14rem"}
                     />
                     <Column
                         field='apvJsonBody.SALES_END_MV'
                         header='End of production'
                         sortable
                         filter
                         filterField='apvJsonBody.SALES_END_MV'
                         showFilterMatchModes={false}
                         body={dateBodyTemplate}
                         filterElement={dateFilterTemplate}
                         className={"minWidth_15rem"}
                     />
                     <Column
                         field='apvJsonBody.ADDITIONAL_TECHNOLOGIES_APV_HIDDEN'
                         header='Additional Technologies (APV)'
                         sortable
                         filter
                         filterField='apvJsonBody.ADDITIONAL_TECHNOLOGIES_APV_HIDDEN'
                         showFilterMatchModes={false}
                         filterElement={representativeFilterTemplate}
                         className={"minWidth_21rem"}
                     />
                     <Column
                         field='apvJsonBody.MV_ASSEMBLY_SITES_WITH_DATES'
                         header='Assembly Sites (MV)'
                         sortable
                         filter
                         filterField='apvJsonBody.MV_ASSEMBLY_SITES_WITH_DATES'
                         showFilterMatchModes={false}
                         filterElement={representativeFilterTemplate}
                         className={"minWidth_15rem"}
                     />
                     <Column
                         field='apvJsonBody.comment'
                         header='Comment'
                         sortable
                         filter
                         className={"minWidth_14rem"}
                     />
                      {props_additionalAttributeValue && props_additionalAttributeValue.length > 0 && (
                        props_additional_attribute.map((data:any,index:number) => (
                            <Column
                                field={`apvJsonBody.${data}`}
                                style={{ width: '25%' }}
                                key={index}
                                header={data}
                                editor={(options) => cellEditor(options)}
                                onCellEditComplete={onCellEditComplete}
                                sortable
                                filter
                                className={"minWidth_14rem"}
                            />
                        ))
                    )}
                      
                 </DataTable>
                 <Paginator
                     template={paginateTemplate}
                     first={basicFirst}
                     rows={basicRows}
                     totalRecords={metaDataa && metaDataa.totalRecords}
                     onPageChange={handlePageChange}
                 ></Paginator>
             </div>
             <CreateNewCluster
                IsModalOpened={isModalOpen}
                onCloseModal={handleCloseModal}
                outputFromModal={onSubmitCreateCluster}
                data={templateDataData}
            />      
 
             <Dialog
                 visible={commentDialog}
                 header='Add Comment'
                 modal
                 className='p-fluid comment-dialog-width'
                 footer={commentDialogFooter}
                 onHide={hideDialog}
             >
                 <div className='field'>
                     <InputTextarea
                         rows={5}
                         cols={30}
                         value={commnetValue}
                         onChange={(e) => setCommentValue(e.target.value)}
                     />
                 </div>
             </Dialog>

             <Dialog
                visible={openModal}
                header='Add market specific attributes'
                modal
                className='p-fluid comment-dialog-width'
                footer={attributeDialogFooter}
                onHide={closeAddAttributeDialog}
            >
                <div className='field'>

                    <TextField
                        placeholder="Enter market specific attribute"
                        className="market-attribute-text-area"
                        sx={{ width: '100%' }}
                        value={attributeValue}
                        onChange={(e) => setAttributeValue(e.target.value)}
                        onFocus={checkFlag}
                    />
                    <div className="text_area_width">OR</div>
                    <div className="field_size">
                        <TextField
                            className='textfield_size'
                            sx={{ width: '100%' }}
                            select
                            label="Market specific attribute"
                            onFocus={checkFlag}
                            disabled={textarea}
                            SelectProps={{
                                multiple: false,
                                value: attribute,
                                renderValue: (
                                    option: any
                                ) => option.en,
                                onChange:
                                    handleAttributeValueChange,
                            }}>

                            {marketAttributes.map(
                                (
                                    option: any,
                                    index: any
                                ) => (
                                    <MenuItem
                                        key={index}
                                        value={option}>

                                        {option.en}
                                    </MenuItem>
                                )
                            )}
                        </TextField>
                    </div>
                </div>
            </Dialog>
             {showAlert && <ShowNotification showToast={showAlert} data={dataToDisplay} onAlertClose={handleAlertClose}/> }
             {loading && (
                 <div className='loader'>
                     <Loader />
                 </div>
             )}
         </div>
     );
 };
 
 export default DataTables;
 