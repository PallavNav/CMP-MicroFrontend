/** @format */
/**
 * @author Nav Pallav
 * @Refactored Nav Pallav (From .js to .tsx)
 * @description The create new cluster and assigning modal to cluster logic for model goes here.
 */

import React, { useState, useRef } from "react";
import Backdrop from "@mui/material/Backdrop";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import ClusterData from "../../assets/json/clusterData.json";
import "./CreateNewCluster.scss";
import CloseIcon from "@mui/icons-material/Close";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useTranslation } from 'react-i18next';
import { useLocation } from "react-router-dom";


interface ClusterTypeList {
    type: string;
    id: number;
}

interface TimeSpanList {
    span: string;
    id: number;
}

const modal_design = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    p: 4,
    width: "50%",
    height: "35rem",
};

export default function CreateNewCluster(props: any) {
    let createSection,
        assignSection,
        createRequestPayload: any = {},
        assignRequestPayload: any = {},
        displayInternalNav: any;
    let location = useLocation();

    const modelYearList = props.data.data.technicalModelYear;
    const timeSpanToShow: Array<TimeSpanList> = ClusterData['timeSpan'];  // Type conversion has to be checked here again.

    const marketList = props.data.data.market;
    const modalSeries = props.data.data.modelSeries;
    const existingClusterName = props.data.data.existingClusterName;
    const clusterTypeToshow: Array<ClusterTypeList> = ClusterData['clusterType']; // Type conversion has to be checked here again.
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

    createSection =
        props &&
        props.data &&
        props.data.clusterSectionToDisplay &&
        props.data.clusterSectionToDisplay === "CREATE_CLUSTER"
            ? true
            : false;

    assignSection =
        props &&
        props.data &&
        props.data.clusterSectionToDisplay &&
        props.data.clusterSectionToDisplay === "ASSIGN_CLUSTER"
            ? true
            : false;

    displayInternalNav =
        props &&
        props.data &&
        props.data.viewDetails &&
        props.data.viewDetails === "APV_OVERVIEW"
            ? true
            : false;

    const [clusterType, setClusterType] = useState<any>("");
    const [timeSpan, setTimeSpan] = useState<any>("");
    const [existingClusterAssignView, setExistingClusterAssignmentView] =
        useState([]);
    const [marketCreateView, setMarketCreateView] = useState([]);
    const [modalYearCreateView, setModalYearCreateView] = useState<any>("");
    const [modalSeriesCreateView, setModalSeriesCreateView] = useState([]);
    const [displayClusterCreation, setDisplayClusterCreation] =
        useState(createSection);
    const [displayClusterAssignment, setDisplayClusterAssignment] =
        useState(assignSection);
    const [modalHeader, setHeading] = useState(props.data.title);
    const [showInternalModalNavigation, setInternalModalNavigation] =
        useState(displayInternalNav);
    const [formInput, setFormInput] = useState<any>("");
    let [clusterName, setClusterName] = useState<any>("");
    const [createClusterFormValidationError, setCreateFormValidationError] =
        useState<any>({
            modelYearError: false,
            clusterNameError: false,
            marketError: false,
        });
    const [
        assignClusterFormValidationError,
        setAssignClusterFormValidationError,
    ] = useState("");
    const [checked, setChecked] = useState<boolean>(false);
    const { t:translate, i18n } = useTranslation()

    function submitCreateCluster(data: any) {
        setAssignClusterFormValidationError("");
        resetCreateFormValidation();
        props.outputFromModal(data);
    }

    function onModalClose() {
        formReset();
        props.onCloseModal();
    }

    const formReset = (data?: string) => {
        setExistingClusterAssignmentView([]);
        setModalYearCreateView("");
        if (!data) {
            setClusterType("");
        }
        setTimeSpan("");
        setModalSeriesCreateView([]);
        setMarketCreateView([]);
        setFormInput({ ["comments"]: "" });
        setAssignClusterFormValidationError("");
        resetCreateFormValidation();
        setClusterName("");
        setChecked(false);
        if (displayInternalNav) {
            setInternalModalNavigation(true);
            setDisplayClusterCreation(false);
            setDisplayClusterAssignment(true);
            setHeading(translate("assign_cluster"));
        }
    };

    const resetCreateFormValidation = () => {
        setCreateFormValidationError({
            clusterNameError: false,
            modelYearError: false,
            marketError: false,
        });
    };

    const switchToClusterAssignment = () => {
        setDisplayClusterCreation(false);
        setDisplayClusterAssignment(true);
        setHeading(translate("assign_cluster"));
    };

    const switchToClusterCreation = () => {
        setDisplayClusterAssignment(false);
        setDisplayClusterCreation(true);
        setHeading(translate("create_new_cluster"));
        if(location.pathname == '/clusterOverview/clusterDetails') {
            setClusterType({id: 2,type: "Market Cluster"})
        }
    };

    const createNewCluster = (event: any) => {
        event.preventDefault();

        if (modalSeriesCreateView.length > 0) {
            modalSeriesCreateView.forEach((data: any) => {
                delete data["selected"];
                delete data["codeBar"];
            });
        }

        if (marketCreateView.length > 0) {
            marketCreateView.forEach((data: any) => {
                delete data["selected"];
                delete data["pdm_code"];
                delete data["product_group"];
            });
        }

        createRequestPayload = {};
        createRequestPayload["clusterType"] = clusterType;
        createRequestPayload["clusterName"] = clusterName;
        createRequestPayload["modelYear"] = modalYearCreateView;
        createRequestPayload["modelSeries"] = modalSeriesCreateView;
        createRequestPayload["market"] = marketCreateView;
        createRequestPayload["timeSpan"] = timeSpan;
        createRequestPayload["comments"] = formInput.comments;
        createFormValidation();
        if (createFormValidation()) {
            displayInternalNav = false;
            formReset("noReset");
            submitCreateCluster(createRequestPayload);
        } else {
        }
    };

    const assignToExistingCluster = () => {
        let extractExistingClustersIds:Array<String> = [];

        assignRequestPayload = {};
        if(existingClusterAssignView){
            existingClusterAssignView.forEach((data:any)=>{
                extractExistingClustersIds.push(data.id); 
            })
        }
        assignRequestPayload["clusterIds"] = extractExistingClustersIds;
        assignFormValidation();
        if (assignFormValidation()) {
            submitCreateCluster(assignRequestPayload);
            setExistingClusterAssignmentView([]);
        }
    };

    // This code has to be optimized using Formik   
    const createFormValidation = () => {
        let isFormValid: boolean = true;

        if (
            createRequestPayload &&
            createRequestPayload.clusterType["id"] === 1
        ) {
            if (
                !createRequestPayload.clusterName &&
                !createRequestPayload.modelYear
            ) {
                isFormValid = false;
                setCreateFormValidationError({
                    clusterNameError: true,
                    modelYearError: true,
                });
            } else if (!createRequestPayload.clusterName) {
                isFormValid = false;
                setCreateFormValidationError({
                    clusterNameError: true,
                });
            } else if (!createRequestPayload.modelYear) {
                isFormValid = false;
                setCreateFormValidationError({
                    modelYearError: true,
                });
            } else {
            }
        } else if (
            createRequestPayload &&
            createRequestPayload.clusterType["id"] === 2
        ) {
            if (
                !createRequestPayload.clusterName &&
                !(createRequestPayload.market.length > 0)
            ) {
                isFormValid = false;
                setCreateFormValidationError({
                    clusterNameError: true,
                    marketError: true,
                });
            } else if (!createRequestPayload.clusterName) {
                isFormValid = false;
                setCreateFormValidationError({
                    clusterNameError: true,
                });
            } else if (createRequestPayload.market.length < 1) {
                isFormValid = false;
                setCreateFormValidationError({
                    marketError: true,
                });
            } else {
            }
        } else {
            isFormValid = true;
        }

        return isFormValid;
    };

    const assignFormValidation = () => {
        let isFormValid,
            clusterNameValidationError = "";

        if (
            assignRequestPayload &&
            assignRequestPayload.clusterIds.length > 0
        ) {
            isFormValid = true;
        } else {
            isFormValid = false;
            clusterNameValidationError = translate("please_select_cluster_name");   
            setAssignClusterFormValidationError(clusterNameValidationError);
        }

        return isFormValid;
    };

    const MarketSelectCreateView = (event: any) => {
        let clusterNameToUpdate: any,
            addSuggestedTimeSpan: any,
            formatSelectedMarketNames: Array<String> = [],
            formatSelectedModelSeriesNames: Array<String> = [];

        if (event.target.value.length > 0) {
            event.target.value.forEach((data: any) => {
                formatSelectedMarketNames.push(data.name);
            });
        }

        if (timeSpan && timeSpan.span) {
            addSuggestedTimeSpan = timeSpan.span;   
        }

        if (modalSeriesCreateView.length > 0) {
            modalSeriesCreateView.forEach((data: any) => {
                formatSelectedModelSeriesNames.push(data.name);
            });
        }

        setMarketCreateView(event.target.value);
        resetCreateFormValidation();
        if (checked) {
            clusterNameToUpdate = [formatSelectedMarketNames.join('/'), addSuggestedTimeSpan, formatSelectedModelSeriesNames.join('/')].join("  ");
            setClusterName(clusterNameToUpdate);
        }
    };

    const MSSelectCreateView = (event: any) => {
        let clusterNameToUpdate: any,
            addSuggestedTimeSpan: any,
            formatSelectedMarketNames: Array<String> = [],  
            formatSelectedModelSeriesNames: Array<String> = [];

        if (event.target.value.length > 0) {
            event.target.value.forEach((data: any) => {
                formatSelectedModelSeriesNames.push(data.name);
            });
        }

        if (marketCreateView.length > 0) {
            marketCreateView.forEach((data: any) => {
                formatSelectedMarketNames.push(data.name);
            });
        }

        if (timeSpan && timeSpan.span) {
            addSuggestedTimeSpan = timeSpan.span;
        }

        setModalSeriesCreateView(event.target.value);
        if (checked) {
            if(clusterType['id']=== 1) {
                clusterNameToUpdate = [modalYearCreateView.name, formatSelectedModelSeriesNames.join('/')].join("  ");
            }else{
                clusterNameToUpdate = [formatSelectedMarketNames.join('/'), addSuggestedTimeSpan, formatSelectedModelSeriesNames.join('/')].join("  ");
            }
            setClusterName(clusterNameToUpdate);
        }
    };

    const TimeSpanSelectCreateView = (event: any) => {
        let clusterNameToUpdate: any,
            formatSelectedMarketNames: Array<String> = [],  
            formatSelectedModelSeriesNames: Array<String> = [];

        if (marketCreateView.length > 0) {
            marketCreateView.forEach((data: any) => {
                formatSelectedMarketNames.push(data.name);
            });
        }

        if (modalSeriesCreateView.length > 0) {
            modalSeriesCreateView.forEach((data: any) => {
                formatSelectedModelSeriesNames.push(data.name);
            });
        }

        setTimeSpan(event.target.value);
        if (checked) {
            clusterNameToUpdate = [formatSelectedMarketNames.join('/'), event.target.value['span'], formatSelectedModelSeriesNames.join('/')].join("  ");
            setClusterName(clusterNameToUpdate);
        }
    };

    const MYSelectCreateView = (event: any) => {
        let clusterNameToUpdate: any,
            formatSelectedModelSeriesNames: Array<String> = [];

        if (modalSeriesCreateView.length > 0) {
            modalSeriesCreateView.forEach((data: any) => {
                formatSelectedModelSeriesNames.push(data.name);
            });
        }

        if (event.target.value) {
            resetCreateFormValidation();
            setModalYearCreateView(event.target.value);
            if (checked) {
                clusterNameToUpdate = [
                    event.target.value["name"],
                    formatSelectedModelSeriesNames.join("/"),
                ].join("  ");
                setClusterName(clusterNameToUpdate);
            }
        }
    };

    const ExistingClusterAssignmentView = (event: any) => {
        if (event.target.value) {
            setAssignClusterFormValidationError("");
            setExistingClusterAssignmentView(event.target.value);
        }
    };

    const handleCommentInput = (event: any) => {
        const comments = event.target.name;
        const newValue = event.target.value;
        setFormInput({ [comments]: newValue });
    };

    const handleClusternameChange = (event: any) => {
       
        const value = event.target.value;
        setClusterName(value);
        resetCreateFormValidation();
    };

    const setDefaultClusterName = (event: any) => {
        let defaultName: any;

        defaultName = formatSuggestedName();

        if (event.target.checked) {
            setChecked(true);
            setClusterName(defaultName);
            resetCreateFormValidation();
        } else {
            setChecked(false);
            setClusterName("");
        }
    };

    const handleClusterChange = (event: any) => {
        setClusterType(event.target.value);
        clearFieldsBasedOnClusterType();
    };

    const clearFieldsBasedOnClusterType = () => {
        setModalYearCreateView("");
        setModalSeriesCreateView([]);
        setMarketCreateView([]);
        setClusterName("");
        setTimeSpan([]);
        setChecked(false);
        setFormInput({ ["comments"]: "" });
        setAssignClusterFormValidationError("");
        resetCreateFormValidation();
        setExistingClusterAssignmentView([]);
    };

    const formatSuggestedName = () => {
        let formattedName: any,
            addSuggestedTimeSpan: any,
            formatSelectedMarketNames: Array<String> = [],
            formatSelectedModelSeriesNames: Array<String> = [];

        if (modalSeriesCreateView.length > 0) {
            modalSeriesCreateView.forEach((data: any) => {
                formatSelectedModelSeriesNames.push(data.name);
            });
        }

        if (marketCreateView.length > 0) {
            marketCreateView.forEach((data: any) => {
                formatSelectedMarketNames.push(data.name);
            });
        }

        if (timeSpan && timeSpan.span) {
            addSuggestedTimeSpan = timeSpan.span;
        }
          
        if (clusterType["id"] === 1) {
            formattedName = [
                modalYearCreateView.name,
                formatSelectedModelSeriesNames.join("/"),
            ].join(" ");
        } else {
            formattedName = [
                formatSelectedMarketNames.join("/"),
                addSuggestedTimeSpan,
                formatSelectedModelSeriesNames.join("/"),
            ].join(" ");
        }
        return formattedName;
    };

    return (
        <div>
            <Modal
                aria-labelledby='transition-modal-title'
                aria-describedby='transition-modal-description'
                open={props.IsModalOpened}
                closeAfterTransition
                BackdropComponent={Backdrop}
            >
                <Fade in={props.IsModalOpened}>
                    <Box sx={modal_design} className='modal_design'>
                        <Tooltip title='Close' placement='bottom'>
                            <IconButton
                                onClick={onModalClose}
                                className='modal_close_btn'
                            >
                                <CloseIcon />
                            </IconButton>
                        </Tooltip>
                        <Typography
                            id='transition-modal-title'
                            variant='h6'
                            component='h2'
                        >
                            {modalHeader}
                        </Typography>
                        <div>
                            <Box
                                component='form'
                                sx={{
                                    "& .MuiTextField-root": {
                                        m: 1,
                                        width: "25ch",
                                    },
                                }}
                                noValidate
                                autoComplete='off'
                            >
                                {/* Assign to existing cluster ---starts */}

                                {displayClusterAssignment &&
                                existingClusterName ? (
                                    <div className='form_design'>
                                        <div>
                                            <TextField
                                                select
                                                label={translate("cluster_name")}
                                                className='existing_cluster_name_field'
                                                SelectProps={{
                                                    multiple: true,
                                                    value: existingClusterAssignView,
                                                    onChange:
                                                        ExistingClusterAssignmentView,
                                                }}
                                                required
                                                error={
                                                    assignClusterFormValidationError.length >
                                                    0
                                                }
                                                helperText={
                                                    assignClusterFormValidationError
                                                }
                                            >
                                                {existingClusterName.map(
                                                    (
                                                        option: any,
                                                        index: number
                                                    ) => (
                                                        <MenuItem
                                                            key={
                                                                option.id
                                                            }
                                                            value={
                                                                option
                                                            }
                                                        >
                                                            {option.name}
                                                        </MenuItem>
                                                    )
                                                )}
                                            </TextField>
                                        </div>

                                        <div className='modal_btns'>
                                            <div>
                                                <ThemeProvider
                                                    theme={modalButton}
                                                >
                                                    <Button
                                                        color='primary'
                                                        variant='contained'
                                                        disableElevation
                                                        className='existing-cluster'
                                                        onClick={
                                                            assignToExistingCluster
                                                        }
                                                    >
                                                         {translate("assign_to_existing_cluster")}
                                                    </Button>
                                                </ThemeProvider>
                                            </div>

                                            <div>
                                                <ThemeProvider
                                                    theme={modalButton}
                                                >
                                                    <Button
                                                        color='primary'
                                                        variant='contained'
                                                        className='existing-cluster'
                                                        onClick={
                                                            switchToClusterCreation
                                                        }
                                                    >
                                                        {translate("assign_and_create_new")}
                                                    </Button>
                                                </ThemeProvider>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    void 0
                                )}

                                {/* Assign to existing cluster ---ends */}

                                {/* Create new cluster design ---starts */}
                                {displayClusterCreation ? (
                                    <div className='form_design'>
                                        <div className='form_alignment'>
                                            <div>
                                                <TextField
                                                    className='textfield_width'
                                                    select
                                                    label={translate("choose_cluster_type")}  
                                                    SelectProps={{
                                                        multiple: false,
                                                        value: clusterType,
                                                        renderValue: (
                                                            option: any
                                                        ) => option.type,
                                                        onChange:
                                                            handleClusterChange,
                                                    }}
                                                >
                                                    {clusterTypeToshow.map(
                                                        (
                                                            option: any,
                                                            index: any
                                                        ) => (
                                                            <MenuItem
                                                                key={index}
                                                                value={option}
                                                            >
                                                                {option.type}
                                                            </MenuItem>
                                                        )
                                                    )}
                                                </TextField>
                                            </div>
                                            {clusterType && (
                                                <div className='display_flex'>
                                                    <div>
                                                        <TextField
                                                            className='textfield_width'
                                                            label={translate("cluster_name")}  
                                                            multiline
                                                            required
                                                            rows={2}
                                                            size='small'
                                                            name='clusterName'
                                                            value={clusterName}
                                                            onChange={
                                                                handleClusternameChange
                                                            }
                                                            InputProps={{
                                                                readOnly:
                                                                    checked
                                                                        ? true
                                                                        : false,
                                                            }}
                                                            variant={
                                                                checked
                                                                    ? "filled"
                                                                    : "outlined"
                                                            }
                                                            error={
                                                                createClusterFormValidationError.clusterNameError
                                                            }
                                                            helperText={
                                                                createClusterFormValidationError.clusterNameError
                                                                    ? translate("create_name_is_required")
                                                                    : void 0
                                                            }
                                                        />
                                                    </div>

                                                    {/* this code of Checkbox has to be customized later as per MBUI */}
                                                    <div className='display_flex pd-t_checkbox '>
                                                        <span>
                                                            <input
                                                                type='checkbox'
                                                                disabled={
                                                                    (clusterType[
                                                                        "id"
                                                                    ] === 1 &&
                                                                        modalYearCreateView.length ===
                                                                            0) ||
                                                                    (clusterType[
                                                                        "id"
                                                                    ] === 2 &&
                                                                        marketCreateView.length ===
                                                                            0)
                                                                }
                                                                onChange={
                                                                    setDefaultClusterName
                                                                }
                                                                checked={
                                                                    checked
                                                                }
                                                                className='checkbox_design'
                                                            />
                                                        </span>
                                                        <span className='text_color_label text_color'>
                                                            &nbsp; {translate("use_suggested_name")}
                                                        </span>
                                                    </div>
                                                </div>
                                            )}

                                            <div className='suggested_name_design'>
                                                <div>
                                                    {modelYearList &&
                                                        clusterType &&
                                                        clusterType["id"] ===
                                                            1 &&
                                                        modelYearList.length >
                                                            0 && (
                                                            <TextField
                                                                className='textfield_width'
                                                                select
                                                                label={translate("technical_model_year")}  
                                                                SelectProps={{
                                                                    multiple:
                                                                        false,
                                                                    value: modalYearCreateView,
                                                                    renderValue:
                                                                        (
                                                                            option: any
                                                                        ) => {
                                                                            return [
                                                                                `${option.name} (${option.code})`
                                                                            ]
                                                                        },
                                                                    onChange:
                                                                        MYSelectCreateView,
                                                                }}
                                                                required
                                                                error={
                                                                    createClusterFormValidationError.modelYearError
                                                                }
                                                                helperText={
                                                                    createClusterFormValidationError.modelYearError
                                                                        ? translate("technical_model_year_is_required")
                                                                        : void 0
                                                                }
                                                            >
                                                                {modelYearList.map(
                                                                    (
                                                                        option: any,
                                                                        index: number
                                                                    ) => (
                                                                        <MenuItem
                                                                            key={
                                                                                index
                                                                            }
                                                                            value={
                                                                                option
                                                                            }
                                                                        >
                                                                            {
                                                                                option.name
                                                                            }
                                                                            &nbsp;
                                                                            (
                                                                            {
                                                                                option.code
                                                                            }
                                                                            )
                                                                        </MenuItem>
                                                                    )
                                                                )}
                                                            </TextField>
                                                        )}
                                                </div>
                                            </div>

                                            <div>
                                                {marketList &&
                                                    clusterType &&
                                                    clusterType["id"] === 2 &&
                                                    marketList.length > 0 && (
                                                        <TextField
                                                            className='textfield_width'
                                                            select
                                                            label={translate("market")}  
                                                            SelectProps={{
                                                                multiple: true,
                                                                value: marketCreateView,
                                                                onChange:
                                                                    MarketSelectCreateView,
                                                            }}
                                                            required
                                                            error={
                                                                createClusterFormValidationError.marketError
                                                            }
                                                            helperText={
                                                                createClusterFormValidationError.marketError
                                                                    ? translate("market_is_required")
                                                                    : void 0
                                                            }
                                                        >
                                                            {marketList.map(
                                                                (
                                                                    option: any,
                                                                    index: number
                                                                ) => (
                                                                    <MenuItem
                                                                        key={
                                                                            index
                                                                        }
                                                                        value={
                                                                            option
                                                                        }
                                                                    >
                                                                        {
                                                                            option.name
                                                                        }
                                                                    </MenuItem>
                                                                )
                                                            )}
                                                        </TextField>
                                                    )}
                                            </div>

                                            <div>
                                                {timeSpanToShow &&
                                                    clusterType["id"] === 2 &&
                                                    timeSpanToShow.length >
                                                        0 && (
                                                        <TextField
                                                            className='textfield_width'
                                                            select
                                                            variant='outlined'
                                                            label={translate("timespan")} 
                                                            name='timespan'
                                                            SelectProps={{
                                                                multiple: false,
                                                                value: timeSpan,
                                                                renderValue: (
                                                                    option: any
                                                                ) =>
                                                                    option.span,
                                                                onChange:
                                                                    TimeSpanSelectCreateView,
                                                            }}
                                                        >
                                                            {timeSpanToShow.map(
                                                                (
                                                                    option: any,
                                                                    index: number
                                                                ) => (
                                                                    <MenuItem
                                                                        key={
                                                                            index
                                                                        }
                                                                        value={
                                                                            option
                                                                        }
                                                                    >
                                                                        {
                                                                            option.span
                                                                        }
                                                                    </MenuItem>
                                                                )
                                                            )}
                                                        </TextField>
                                                    )}
                                            </div>

                                            <div>
                                                {modalSeries &&
                                                    clusterType.id &&
                                                    modalSeries.length > 0 && (
                                                        <TextField
                                                            className='textfield_width'
                                                            select
                                                            variant='outlined'
                                                            label={translate("model_series")} 
                                                            name='modelSeries'
                                                            SelectProps={{
                                                                multiple: true,
                                                                value: modalSeriesCreateView,
                                                                onChange:
                                                                    MSSelectCreateView,
                                                            }}
                                                        >
                                                            {modalSeries.map(
                                                                (
                                                                    option: any,
                                                                    index: number
                                                                ) => (
                                                                    <MenuItem
                                                                        key={
                                                                            index
                                                                        }
                                                                        value={
                                                                            option
                                                                        }
                                                                    >
                                                                        {
                                                                            option.name
                                                                        }
                                                                    </MenuItem>
                                                                )
                                                            )}
                                                        </TextField>
                                                    )}
                                            </div>

                                            {clusterType && (
                                                <div>
                                                    <TextField
                                                        label={translate("comment")} 
                                                        multiline
                                                        rows={3}
                                                        className='multiline'
                                                        size='small'
                                                        name='comments'
                                                        value={
                                                            formInput.comments
                                                        }
                                                        onChange={
                                                            handleCommentInput
                                                        }
                                                    />
                                                </div>
                                            )}
                                        </div>

                                        <div className='modal_btns'>
                                            {showInternalModalNavigation && (
                                                <div>
                                                    <ThemeProvider
                                                        theme={modalButton}
                                                    >
                                                        <Button
                                                            color='primary'
                                                            variant='contained'
                                                            disableElevation
                                                            onClick={
                                                                switchToClusterAssignment
                                                            }
                                                        >
                                                            {translate("assign_to_existing_cluster")}
                                                        </Button>
                                                    </ThemeProvider>
                                                </div>
                                            )}
                                            {clusterType && (
                                                <div>
                                                    <ThemeProvider
                                                        theme={modalButton}
                                                    >
                                                        <Button
                                                            color='primary'
                                                            variant='contained'
                                                            disableElevation
                                                            onClick={
                                                                createNewCluster
                                                            }
                                                        >
                                                            {showInternalModalNavigation 
                                                                ?translate("assign_and_create_new_cluster")
                                                                : translate("create_cluster") }
                                                        </Button>
                                                    </ThemeProvider>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ) : (
                                    void 0
                                )}

                                {/* Create new cluster design ---ends */}
                            </Box>
                        </div>
                    </Box>
                </Fade>
            </Modal>
        </div>
    );
}
