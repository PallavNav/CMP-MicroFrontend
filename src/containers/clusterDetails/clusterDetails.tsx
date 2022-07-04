import React,{ useState, useEffect } from 'react';
import axios from 'axios'
import { useLocation } from 'react-router-dom';
import { baseURL } from '../../environments/environment';
import DataTables from '../../components/datatable/dataTables'
import { Stack } from '@mui/material';
import "../../index.scss";
import "./clusterDetails.scss";
import { useTranslation } from "react-i18next";



const ClusterDetails = () => {
  const { t: translate, i18n } = useTranslation();
    const { state } = useLocation();
    const [apvData, setApvData] = useState<any>(null);
    const [detail, setDetail] = useState<any>(null);
    const [pageNum,setPageNum] = useState(0)
  let abc = true;
    let isMount = true
    const loadData = async (metadata:any) => {
      await axios
        .post(baseURL + `cluster/${state}/details`,metadata)
        .then((response: any) => {
          if (isMount) {
            let res =  response.data
            setApvData(res.apvResponse);
            setDetail(res);
            }
        })
        .catch((error) => {
          // setError(error)
        })
      }

     const handlePageChange = (index:number) => {
        let metadata = {
          pageIndex: index,
          pageSize: 100,
          sort: null,
        };
        loadData(metadata);
      }
    useEffect(() => {
      let metadata = {
       pageIndex: pageNum,
       pageSize: 100,
       sort: null,
    };
    loadData(metadata);
        return () => {
          isMount = false
        }
      }, [])
    return (
      <>
        <div className="upper-quad">
        <div className="row-details">
          <Stack direction="column"  className="stack-display">
          <label>{translate("cluster_name")} : </label>
            {detail && <p>{detail.name}</p>}
          </Stack>
          <div className={detail?.details?.type == 'MODELYEAR' ? "row-details": "disabled"}>
          <Stack direction="column" className="stack-display">
          <label>{translate("technical_model_year")} : </label>
          {detail &&<p>{detail.attributes.technicalModelYear.name}</p>}
          </Stack>
          </div>
          <Stack direction="column" className="stack-display">
          <label>{translate("model_series")} : </label>
          {detail && detail?.attributes?.modelSeries.map((item:any,index:number)=>{
            return <span key={index}>{item.name}</span>
        })}
         
          </Stack>
          <div className={detail?.details?.type == "MARKET" ? "row-details": "disabled"}>
              <Stack direction="column" className="stack-display">
                <label>{translate("market")} : </label>
                { detail && detail?.attributes?.market.map((item:any,index:number)=>{
                   return <span key={index}>{item.name}</span>
        })}
              </Stack>

              <Stack direction="column" >
                <label>{translate("certification_timespan")} : </label>
                {detail && <p>{detail.details.timeSpan}</p>}
              </Stack>
            </div>
        </div>
          <div >
            <Stack direction="row" spacing={1} className="stack2-display">
            <label>{translate("status")} : </label>
              <p>Draft</p>
            </Stack>
            <Stack direction="row" spacing={1} className="stack2-display">
            <label>{translate("comment")} : </label>
              {detail && <p>{detail.details.comment}</p>}
            </Stack>
             </div>
          </div>
          
          {apvData && <div className="upper-quad"> <DataTables apvRes={apvData} clusterId={state} handlePageChange={handlePageChange}/></div>}
        </>
    );
};

export default ClusterDetails;
