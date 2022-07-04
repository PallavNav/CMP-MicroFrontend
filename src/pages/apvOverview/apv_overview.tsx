/** @format */
/**
 * @author Nav Pallav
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
import CreateNewCluster from "../createNewCluster/CreateNewCluster";
import { useLocation } from "react-router-dom";
import ClusterData from "../../assets/json/clusterData.json";
//import { APVOverviewService } from '../../services/ApvoverviewService';

import "primeicons/primeicons.css";
import "primereact/resources/themes/md-light-indigo/theme.css";
import "primereact/resources/primereact.css";
import "../../index.scss";
import "./apv_overview.scss";
import { useTranslation } from "react-i18next";
import APVOverviewPreFilter from "../apvPreFilterView/apv_pre_filter_view";
import { OverlayPanel } from "primereact/overlaypanel";
import Loader from "../../components/loader/Loader";
import ShowNotification from "../../components/alerts/Alert";

const baseURL = utils.baseURL;

const APVOverview = () => {
    const { t: translate, i18n } = useTranslation();
    let emptyComment = {
        comment: "",
    };

    let commentPayloadObj = null;

    // const apvOverviewService = new APVOverviewService();
    let navigate = useNavigate();
    let location = useLocation();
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
    const [apvListData, setApvListDataa] = useState(null);
    const [metaDataa, setMetaDataa] = useState<any>(null);
    const [selectedRecords, setSelectedRecords] = useState<any>(null);
    const [error, setError] = React.useState(null);
    const [marketLaunch, setMarketLaunch] = useState<any[]>([]);
    const [market, setMarket] = useState<any[]>([]);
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

    const [filters, setFilters] = useState({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        "apvJsonBody.market.name": {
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
    });
    const [currentPage, setCurrentPage] = useState(0);
    const [basicFirst, setBasicFirst] = useState(0);
    const [basicRows, setBasicRows] = useState(100);
    const [templateDataData, setTemplateData] = useState<any>({
        title:translate("assign_cluster"),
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

    const handleAlertClose = () => {
        setShowAlert(false);
    }

    const handlePageChange = (event: any) => {
        setBasicFirst(event.first);
        setBasicRows(event.rows);
        setCurrentPage(event.page);
        setLoading(true);

        let pageNumber: number = event.page;
        fetchAVP(null, pageNumber);
    };

    const fetchAVP = async (reqObj: any, pageNumber: any) => {
        let reqPayload: any;
        if (reqObj) {
            apvFilterOp.current.toggle(false);
        }
        reqPayload = reqObj ? reqObj : location.state;
        reqPayload.filterObj.metadata = {
            pageIndex: pageNumber,
            pageSize: 100,
            sort: null,
        };
        setLoading(true);
        await axios
            .post(baseURL + "fetchAPVs", reqPayload.filterObj)
            .then((response) => {
                let metaDataa: any = response.data.metadata;
                setMetaDataa(metaDataa);
                axios
                    .get(baseURL + "fetchAllAPVComments")
                    .then((commentData) => {
                        setLoading(false);

                        let apvlist = response.data.data;
                        apvlist.forEach((item: any) => {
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
    useEffect(() => {
        fetchAVP(null, 0);
        assignAPVToClusterDetails();
    }, []);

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
                setTemplateData({
                    ...templateDataData,
                    ["data"]: response[0].data,
                });
            });
        } catch {
            throw Error("Promise failed");
        }
    };

    const formatDate = (date: any) => {
        if(date) {
        var d = new Date(date),
            month = "" + (d.getMonth() + 1),
            day = "" + d.getDate(),
            year = d.getFullYear();

        if (month.length < 2) month = "0" + month;
        if (day.length < 2) day = "0" + day;

        return [day, month, year].join(".");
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
    };

    const getUniqueList = (arr: any) => {
        return [...new Set(arr)];
    };

    const onGlobalFilterChange = (e: any) => {
        const value = e.target.value;
        let _filters = { ...filters };
        _filters["global"].value = value;

        setFilters(_filters);
        setGlobalFilterValue(value);
    };

    const openClusterAssociation = () => {
        setTemplateData(templateDataData);
        setModal(true);
    };

    const handleCloseModal = (event: any, data: any) => {
        setModal(false);
    };

    const onSubmitCreateCluster = (data: any) => {
        let assignedCluster = {},
            createdCluster = {},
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
                let errorCode = error.response.data.errorCode;
                let message: string = "";
                if(errorCode == "0004"){
                    message = translate("msg_existing_apv_overview_validation");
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

    function asisgnAPVSToClusters(data: any) {
        let getRequestForAPVAssignment = new Map(),
            listOfClusterIDs: string[] = data.clusterIds,
            listOfAPVIDs: string[] = [],
            setRequestForAPVAssignment: any = {};

        selectedApvs.forEach((data: any) => {
            listOfAPVIDs.push(data.apvId);
        });

        getRequestForAPVAssignment.set("apvIds", listOfAPVIDs);
        getRequestForAPVAssignment.set("clusterIds", listOfClusterIDs);

        setRequestForAPVAssignment = {
            apvIds: getRequestForAPVAssignment.get("apvIds"),
            clusterIds: getRequestForAPVAssignment.get("clusterIds"),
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

    const saveCommnets = () => {
        let multipleCommentData: any = [];
        if (selectedRecords.length) {
            selectedRecords.forEach((element: any) => {
                let payloadObj = {
                    apvId: element.apvId,
                    comment: commnetValue,
                };
                multipleCommentData.push(payloadObj);
            });
            commentPayloadObj = multipleCommentData;
        } else {
            let payloadObj = {
                apvId: selectedRecords.apvId,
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

    const commentDialogFooter = (
        <React.Fragment>
            <Button
                label={translate("cancel")}
                icon='pi pi-times'
                className='p-button-raised p-button-primary'
                onClick={hideDialog}
            />
            <Button
                label={translate("save")}
                icon='pi pi-check'
                disabled={!commnetValue}
                className='p-button-raised p-button-success'
                onClick={saveCommnets}
            />
        </React.Fragment>
    );
    const renderHeader = () => {
        return (
            <div>
                <OverlayPanel className='overlay' ref={apvFilterOp} showCloseIcon dismissable>
                    <APVOverviewPreFilter
                        parentToChild={isFilterOverlay}
                        onfetchAVP={fetchAVP}
                    />
                </OverlayPanel>
                <div className='flex justify-content-between align-items-right align-right'>
                    <Button
                        type='button'
                        icon='pi pi-pencil'
                        label={translate("add_comment")}
                        onClick={openMultiCommentDialog}
                        className='p-button-raised p-button-success'
                        disabled={
                            (!selectedApvs && selectedApvs === null) ||
                            selectedApvs.length === 0
                        }
                    ></Button>
                    <Button
                        type='button'
                        icon='pi pi-plus-circle'
                        label={translate("assign_to_cluster")}
                        className='p-button-raised p-button-success  p-mx-5'
                        onClick={openClusterAssociation}
                        disabled={
                            (!selectedApvs && selectedApvs === null) ||
                            selectedApvs.length === 0
                        }
                    ></Button>
                    <Button
                        type='button'
                        label={translate("prefilter_button")}
                        className='preFilter'
                        onClick={(e) => apvFilterOp.current.toggle(e)}
                    ></Button>
                    <span className='p-input-icon-left'>
                        <i className='pi pi-search' />
                        <InputText
                            value={globalFilterValue}
                            onChange={onGlobalFilterChange}
                            placeholder={translate("keyword_search")}
                        />
                    </span>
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

    //accordian
    const rowExpansionTemplate = (data: any) => {
        return (
            <div className='history-subtable'>
                <DataTable value={apvDataHistory_UI} responsiveLayout='scroll'>
                    <Column className={"minWidth_6rem"}></Column>
                    <Column className={"minWidth_exp"}></Column>
                    <Column className={"minWidth_act"}></Column>
                    <Column
                        field='apvJsonBody.AV_DECISION_STATUS'
                        className={"minWidth_10rem"}
                    ></Column>
                    <Column
                        field='apvJsonBody.MOPF'
                        className={"minWidth_10rem"}
                    ></Column>
                    <Column
                        field='apvJsonBody.MARKET_LAUNCH'
                        className={"minWidth_14rem"}
                    ></Column>
                    <Column
                        field='apvJsonBody.market.name'
                        className={"minWidth_10rem"}
                    ></Column>
                    <Column
                        field='apvJsonBody.modelSeries.name'
                        className={"minWidth_14rem"}
                    ></Column>
                    <Column
                        field='apvJsonBody.salesNameVehicleType'
                        className={"minWidth_14rem"}
                    ></Column>
                    <Column
                        field='apvJsonBody.model.name'
                        className={"minWidth_21rem"}
                    ></Column>
                    <Column
                        field='apvJsonBody.powertrainValue'
                        className={"minWidth_14rem"}
                    ></Column>
                    <Column
                        field='apvJsonBody.transmission.name'
                        className={"minWidth_14rem"}
                    ></Column>
                    <Column
                        field='apvJsonBody.TRANSMISSION_PROJECT'
                        className={"minWidth_15rem"}
                    ></Column>
                    <Column
                        field='apvJsonBody.edrive.name'
                        className={"minWidth_14rem"}
                    ></Column>
                    <Column
                        field='apvJsonBody.edrivePower'
                        className={"minWidth_14rem"}
                    ></Column>
                    <Column
                        field='apvJsonBody.HV_BATTERIES'
                        className={"minWidth_14rem"}
                    ></Column>
                    <Column
                        field='apvJsonBody.steeringType.name'
                        className={"minWidth_10rem"}
                    ></Column>
                    <Column
                        field='apvJsonBody.emissionTechnology'
                        className={"minWidth_15rem"}
                    ></Column>
                    <Column
                        field='apvJsonBody.AV_EXHAUST_CONFIGURATION_COMBUSTION'
                        className={"minWidth_23rem"}
                    ></Column>
                    <Column
                        field='apvJsonBody.AV_TEST_CYCLE'
                        className={"minWidth_14rem"}
                    ></Column>
                    <Column
                        field='apvJsonBody.AV_ADDITIONAL_TEST_METHOD'
                        className={"minWidth_15rem"}
                    ></Column>
                    <Column
                        field='apvJsonBody.AV_EXHAUST_CODE'
                        className={"minWidth_14rem"}
                    ></Column>
                    <Column
                        field='apvJsonBody.SALES_END_MV'
                        className={"minWidth_15rem"}
                    ></Column>
                    <Column
                        field='apvJsonBody.ADDITIONAL_TECHNOLOGIES_APV_HIDDEN'
                        className={"minWidth_21rem"}
                    ></Column>
                    <Column
                        field='apvJsonBody.MV_ASSEMBLY_SITES_WITH_DATES'
                        className={"minWidth_15rem"}
                    ></Column>
                    <Column className={"minWidth_14rem"}></Column>
                </DataTable>
                <div>
                    {apvHistory.length > 3 ? (
                        <Button
                            className='p-button-link'
                            onClick={toggleHistory}
                        >
                            {showMore}
                        </Button>
                    ) : null}
                </div>
            </div>
        );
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

    const header = renderHeader();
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
                    onRowExpand={apvHistoryData}
                    rowExpansionTemplate={rowExpansionTemplate}
                    onRowClick={(e) => {}}
                    filters={filters}
                    filterDisplay='menu'
                    responsiveLayout='scroll'
                    globalFilterFields={[
                        "apvJsonBody.market.name",
                        "apvJsonBody.modelSeries.name",
                        "apvJsonBody.salesNameVehicleType",
                        "apvJsonBody.model.name",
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
                    <Column expander className={"minWidth_exp"}></Column>
                    <Column
                        header='Actions'
                        body={activityBodyTemplate}
                        className={"minWidth_act"}
                    />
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
                        className={"minWidth_14rem"}
                    />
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
                header={translate("add_comment")}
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
            {showAlert && <ShowNotification showToast={showAlert} data={dataToDisplay} onAlertClose={handleAlertClose}/> }
            {loading && (
                <div className='loader'>
                    <Loader />
                </div>
            )}
        </div>
    );
};

export default APVOverview;
