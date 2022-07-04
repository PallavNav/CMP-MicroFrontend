/*import React libraries*/
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import { Stack } from "@mui/material";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import EditIcon from '@mui/icons-material/Edit';
import IconButton from "@mui/material/IconButton";
import { useTranslation } from "react-i18next";
import Tooltip from "@mui/material/Tooltip";
import { Link } from "react-router-dom";
import { SassNumber } from "sass";

/* import all custom file */
import ShowNotification from "../../components/alerts/Alert";
import { baseURL } from "../../environments/environment";
import DataTables from "../../components/datatable/dataTables";
import APVOverviewNew from '../apvOverviewNew/apv_overview_new'

/* import css*/
import "../../index.scss";
import "./clusterDetails.scss";
/* at the end import image if any*/


const ClusterDetails = () => {
  const { t: translate, i18n } = useTranslation();
  const { state } = useLocation();
  const [apvData, setApvData] = useState<any>(null);
  const [detail, setDetail] = useState<any>(null);
  const [status, setStatus] = useState<any>("Draft");
  const [isEditClicked, setEditClicked] = useState<any>(false);
  const [pageNum, setPageNum] = useState(0);
  const [type,setType] = useState("");
  const [showAlert, setShowAlert] = useState(false);
  const [dataToDisplay, setDataToDisplay] = useState({
        title: "",
        message: "",
        severity: "",
    });
  const [additionalAttribute,setadditionalAttribute]=useState<any>([]);
  const [additionalAttributeValue, setadditionalAttributeValue] = useState<any>(
    [{
      value: "",
      code: "",
      header: "",
    }]
  );
const clusterStatus = ["Draft", "Active", "Complete", "Stopped"];

    let isMount = true;
    const loadData = async (metadata:any) => {
      await axios
        .post(baseURL + `cluster/${state}/details`,metadata)
        .then((response: any) => {
          if (isMount) {
            let res =  response.data;
            setApvData(res.apvResponse);
            setDetail(res);
            setType(res.details.type)
            if (res.apvResponse != null) {
            if(res.details.type != 'MARKET') {
            res.apvResponse.data.forEach((item: any, index: any) => {
              item.apvJsonBody.technicalModelYear = res.attributes.technicalModelYear;
              item.apvJsonBody.technicalModelYear = item.apvJsonBody.technicalModelYear.name + '(' + item.apvJsonBody.technicalModelYear.code + ')'
            });
            } else {

              (res.additionalAttributes != null) ? setadditionalAttribute(res.additionalAttributes) :  setadditionalAttribute([]);
            
              // response for additional attribute value from api
              res.apvIds.forEach((item: any, index: any) => {
                item.additionalAttribute.forEach((individualAdditionalAttributeData: any, index: any) => {
                  let value = individualAdditionalAttributeData.value,
                  code = individualAdditionalAttributeData.code,
                  header = individualAdditionalAttributeData.name
                });

              });
              //response for additional attribute value from api ended
              if(res.assignmentDetails == null ){
                res.apvResponse.data.forEach((item: any, index: any) => {
                  if(Object.keys(res.attributes.technicalModelYear).length) {
                  item.apvJsonBody.technicalModelYear = res.attributes.technicalModelYear;
                  item.apvJsonBody.technicalModelYear = item.apvJsonBody.technicalModelYear.name + '(' + item.apvJsonBody.technicalModelYear.code + ')'
                  }
                });
              }
              if (res.assignmentDetails != null) {
                res.apvResponse.data.forEach((ele: any, i: any, a: any) => {
                   if(res.assignmentDetails[ele.apvId]){
                        res.assignmentDetails[ele.apvId].forEach((el: any, j: number, b: any) => {
                          if (res.assignmentDetails[ele.apvId].length == 1) {
                            ele.apvJsonBody.technicalModelYear = el.name + '(' + el.code + ')';
                          }
                          else if (res.assignmentDetails[ele.apvId].length > 1) {
                            if(j==0){
                              ele.apvJsonBody.technicalModelYear = el.name + '(' + el.code + ')';
                            }else{
                              let ele1 = JSON.parse(JSON.stringify(ele));
                              ele1.apvJsonBody.technicalModelYear = el.name + '(' + el.code + ')';
                              res.apvResponse.data.push(ele1);
                              }
                          }
                        });
                  }
                });
              }
           }
        }
        

            if(res.details && (res.details.status!=null || res.details.status!="")){
              setStatus(res.details.status)
            }
           
      }  
        })
        .catch((error) => {
          // setError(error)
        })
      }

  const handlePageChange = (index: number) => {
    let metadata = {
      pageIndex: index,
      pageSize: 100,
      sort: null,
    };
    loadData(metadata);
  };
  useEffect(() => {
    let metadata = {
      pageIndex: pageNum,
      pageSize: 100,
      sort: null,
    };
    loadData(metadata);
    return () => {
      isMount = false;
    };
  }, []);

   const handleToggle = (event: any) => {
   setStatus(event.target.value);
    setEditClicked(false);
  };
  
  const editButtonClicked = (event: React.MouseEvent<HTMLElement>) => {
    setEditClicked(true);
  }
   const changeStatus = () => {
       if(detail){detail.details.status = status;}
    if(status == 'Active' && createFormValidation()){
        submitChangeStatus(detail);
    }
        }

  
   
  useEffect(() => {
if(status == 'Active' && createFormValidation()){
     changeStatus();
    }
  },[isEditClicked] )
  
  const submitChangeStatus = async (metadata:any) => {
      await axios
        .post(baseURL + `cluster/update`,metadata)
        .then((response: any) => {
          if (isMount) {
            let res =  response.data
          setDataToDisplay({
            title: "Success",
            message: "Cluster status changed",
            severity: "success",
                  });
        setShowAlert(true);
            }
        })
        .catch((error) => {
          // setError(error)
        })
      }
 function handleAlertClose() {
        setShowAlert(false);
    }

      const createFormValidation = () => {
        let isFormValid: boolean = true;
        if(status=='Active' && (apvData==null || apvData.data.length==0)) {
          isFormValid = false;
           setDataToDisplay({
            title: "Error",
            message: "Please assign APVs before changing the status to active",
            severity: "error",
                  });
        setShowAlert(true);
        }
        return isFormValid;
      }

  return (
    <>
      <Stack direction="row" spacing={1} className="breadcrum">
        <Tooltip title="Cluster Overview" placement="bottom-end">
          <Link to="/clusterOverview" className="clusterOverview">
            {translate("cluster_overview_header")}
          </Link>
        </Tooltip>
        <Link to="/" className="link">
          /
        </Link>
        <Tooltip title={detail && detail.name} placement="bottom-end">
          <Link to="/" className="link">
            {detail && (
              <p>
                {detail.name.length > 20
                  ? detail.name.slice(0, 20) + "..."
                  : detail.name}
              </p>
            )}
          </Link>
        </Tooltip>
      </Stack>
      <div className="upper-quad">
        <div className="row-details">
          <Stack direction="column" className="stack-display">
            <label>{translate("cluster_name")} : </label>
            {detail && (
              <Tooltip title={detail.name} placement="bottom">
                <p>
                  {detail.name.length > 30
                    ? detail.name.slice(0, 30) + "..."
                    : detail.name}
                </p>
              </Tooltip>
            )}
          </Stack>

          <div>
            {detail?.details?.type == "MODELYEAR" ? (
              <Stack direction="column" className="stack-display">
                <label>{translate("technical_model_year")} : </label>
                {detail && (
                  <Tooltip
                    title={<span>{detail.attributes.technicalModelYear.name}  ({detail.attributes.technicalModelYear.code})</span>}
                    placement="bottom-start"
                  >
                    <p>{detail.attributes.technicalModelYear.name}  ({detail.attributes.technicalModelYear.code})</p>
                  </Tooltip>
                )}
              </Stack>
            ) : null}
          </div>

          <Stack direction="column" className="stack-display">
            <label>{translate("model_series")} : </label>
            <div>
              <Stack direction="row" className="stack-display">
                {detail &&
                  detail?.attributes?.modelSeries.map(
                    (item: any, index: number, arr: any[]) =>
                      arr.length > 2 ? (
                        <Tooltip
                          title={
                            <>
                              {arr.map((element: any, i: number) => {
                                return (
                                  <span key={element.code}>
                                    {(i ? ',' : ' ' ) + arr[i].name }
                                  </span>
                                );
                              })}
                            </>
                          }
                          placement="bottom"
                        >
                          {index <= 1 ? (
                            <span key={index}>
                              {arr[index].name + (index == 1 ? "..." : ",")}
                            </span>
                          ) : (
                            <span></span>
                          )}
                        </Tooltip>
                      ) : (
                        <Tooltip
                          title={
                            <>
                              {arr.map((element: any, i: number) => {
                                return (
                                  <span key={element.code}>
                                    {(i ? ', ' : '') + arr[i].name}
                                  </span>
                                );
                              })}
                            </>
                          }
                          placement="bottom"
                        >
                          <span key={index}>
                            {item.name + (index != arr.length - 1 ? "," : "  ")}
                          </span>
                        </Tooltip>
                      )
                  )}
              </Stack>
            </div>
          </Stack>

          <div>
            {detail?.details?.type == "MARKET" ? (
              <Stack direction="column" className="stack-display">
                <label>{translate("market")} : </label>
                <div>
                  <Stack direction="row" className="stack-display">
                    {detail &&
                      detail?.attributes?.market.map(
                        (item: any, index: number, arr: any[]) =>
                          arr.length > 2 ? (
                            <Tooltip
                              title={
                                <>
                                  {arr.map((element: any, i: number) => {
                                    return (
                                      <span key={element.code}>
                                        {(i ? ',' : ' ' ) + arr[i].name}
                                      </span>
                                    );
                                  })}
                                </>
                              }
                              placement="bottom"
                            >
                              {index <= 1 ? (
                                <span key={index}>
                                  {arr[index].name + (index == 1 ? "..." : ",")}
                                </span>
                              ) : (
                                <span></span>
                              )}
                            </Tooltip>
                          ) : (
                            <Tooltip
                              title={
                                <>
                                  {arr.map((element: any, i: number) => {
                                    return (
                                      <span key={element.code}>
                                        {(i ? ',' : ' ' ) + arr[i].name}
                                      </span>
                                    );
                                  })}
                                </>
                              }
                              placement="bottom"
                            >
                              <span key={index}>
                                {item.name +
                                  (index != arr.length - 1 ? "," : "  ")}
                              </span>
                            </Tooltip>
                          )
                      )}
                  </Stack>
                </div>
              </Stack>
            ) : null}
          </div>

          <div>
            {detail?.details?.type == "MARKET" ? (
              <Stack direction="column">
                <label>{translate("certification_timespan")} : </label>
                {detail && (
                  <Tooltip title={detail.details.timeSpan} placement="bottom">
                    <p>{detail.details.timeSpan}</p>
                  </Tooltip>
                )}
              </Stack>
            ) : null}
          </div>
        </div>
        <div>
          <Stack direction="row" spacing={1} className="stack2-display">
            <label>{translate("status")} : </label>
             {!isEditClicked && <p>{status}</p>
}
                 {!isEditClicked && 
                 <IconButton  className="editButton"
                                onClick={editButtonClicked}>
                              <EditIcon />
                            </IconButton>
                            }
              
              {isEditClicked &&
               <FormControl variant="standard" className="drop-down">
            <Select
              value={status && status}
              onChange={handleToggle}
              inputProps={{ "aria-label": "Without label" }}
             >
              {clusterStatus.map(item => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </Select>
          </FormControl>
   }
          </Stack>
          <Stack direction="row" spacing={1} className="stack2-display">
            <label>{translate("comment")} : </label>
            {detail && (
              <Tooltip title={detail.details.comment} placement="bottom">
                <p>
                  {detail.details.comment.length > 30
                    ? detail.details.comment.slice(0, 30) + "..."
                    : detail.details.comment}
                </p>
              </Tooltip>
            )}
          </Stack>
        </div>
      </div>

      {apvData && (
        <div className="upper-quad">
          {" "}
          <APVOverviewNew
            apvRes={apvData}
            detail={detail}  
            clustertype={type} 
            additionalAttribute={additionalAttribute}
            clusterId={state}
            handlePageChange={handlePageChange}
          />
        </div>
      )}
       {showAlert && (
                    <ShowNotification
                        showToast={showAlert}
                        data={dataToDisplay}
                        onAlertClose={handleAlertClose}
                    />
                )}
    </>
  );
};

export default ClusterDetails;