/** @format */
/**
 * @author Nav Pallav
 * @Refactored Nav Pallav (From .js to .tsx)
 * @description Prefilter code goes here
 */

import Stack from "@mui/material/Stack";
import AdapterDateFns from "@mui/lab/AdapterDateFns";
import DatePicker from "@mui/lab/DatePicker";
import LocalizationProvider from "@mui/lab/LocalizationProvider";
import TextField from "@mui/material/TextField";
import React, { useState, useEffect } from "react";
import { useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import { baseURL } from "../../environments/environment";
import axios from "axios";
import { useNavigate } from "react-router";
import moment from "moment";
import "./apv_pre_filter_view.scss";
import { useTranslation } from "react-i18next";
const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250
    }
  }
};

const model_design = {};

function getStyles(name: any, personName: any, theme: any) {
  return {
    fontWeight:
      personName.indexOf(name) === -1
        ? theme.typography.fontWeightRegular
        : theme.typography.fontWeightMedium
  };
}

export default function APVOverviewPreFilter({parentToChild, onfetchAVP}: any) {
  let navigate = useNavigate();
  const theme = useTheme();
  const [market, setMarketName] = React.useState([]);
  const [model, setModelName] = React.useState([]);
  const [fromDate, setFromDate] = React.useState<any>(null);
  const [toDate, setToDate] = React.useState<any>(null);
  const [modelSeries, setModelSeries] = React.useState([]);
  const [markets, setMarketList] = React.useState([]);
  const [error, setError] = useState(null);
  const [isValidFromDate, setIsValidFromDate] = useState(true);
  const [loading, setLoading] = useState(true);
  const { t: translate, i18n } = useTranslation()
  const handleModelChange = (event: any) => {
    const {
      target: { value }
    } = event;
    setModelName(typeof value === "string" ? value.split(",") : value);
  };

  const handleMarketChange = (event: any) => {
    const {
      target: { value }
    } = event;
    setMarketName(typeof value === "string" ? value.split(",") : value);
  };

  useEffect(() => {
    const reqPayload = ["market", "modelSeries"];
    axios
      .post(baseURL + "fetchprefilters", reqPayload)
      .then(response => {
        fetchprefilters(
          response.data.fromDate,
          response.data.toDate,
          response.data.modelSeries,
          response.data.market
        );
      })
      .catch(error => {
        setError(error);
      });
  }, []);

  const fetchprefilters = (
    fromDateParam: any,
    toDateParam: any,
    modelaData: any,
    marketData: any
  ) => {
    fromDateParam = (fromDateParam === "Invalid date") ? null : fromDateParam;
    toDateParam = (toDateParam === "Invalid date") ? null : toDateParam;
    fromDateParam && setFromDate(moment(fromDateParam, "YYYY.MM.DD"));
    toDateParam && setToDate(moment(toDateParam, "YYYY.MM.DD"));
    setModelSeries(modelaData);
    setMarketList(marketData);

    const modelSeriesSelectedList = modelaData.filter(
      (item: any) => item.selected === true
    );
    let selectedModelSeries: any = [];
    modelSeriesSelectedList.forEach((item: any) => {
      selectedModelSeries.push(item.name);
    });
    setModelName(selectedModelSeries);

    const marketSelectedList = marketData.filter(
      (item: any) => item.selected === true
    );
    let selectedMarketList: any = [];
    marketSelectedList.forEach((item: any) => {
      selectedMarketList.push(item.name);
    });
    setMarketName(selectedMarketList);

    const isapvOverview = (fromDateParam === "Invalid date" || fromDateParam === null)
    if (!isapvOverview) {
        navigate("/apvOverview", {
          state: {
            filterObj: {
              fromDate: moment(fromDateParam).format("YYYY-MM-DD"),
              market: marketSelectedList,
              modelSeries: modelSeriesSelectedList,
              toDate: toDateParam ? moment(toDateParam).format("YYYY-MM-DD") : null
            }
          }
        });
    }
    setLoading(false);
  };

  const marketSelectedList = markets.filter((item: any) => {
    return market.some((el: any) => {
      return el === item.name;
    });
  });

  const modelSeriesSelectedList = modelSeries.filter((item: any) => {
    return model.some((el: any) => {
      return el === item.name;
    });
  });

  const saveAPVFilter = () => {
    const reqObj ={ filterObj: {
      fromDate: moment(fromDate).format("YYYY-MM-DD"),
      market: marketSelectedList,
      modelSeries: modelSeriesSelectedList,
      toDate: toDate ? moment(toDate).format("YYYY-MM-DD") : null
      }
    }
    parentToChild && onfetchAVP(reqObj, 0);
    navigate("/apvOverview", {
      state: reqObj
    });
  };

  const validateFromDate = (event: any) => {
    setIsValidFromDate(
      moment(event.target.value, "DD.MM.YYYY", true).isValid()
    );
  };

  const resetFilter = () => {
    setFromDate(null);
    setToDate(null);
    setModelName([]);
    setMarketName([]);
  };

  return (
    <React.Fragment>
      <div
        className={`model_design ${loading ? "apv_wrapper hide-form" : "apv_wrapper show-form"}`}
      >
      {
        !parentToChild ? <Stack spacing={2} direction="column">
          <label className="main-header">
          {translate("apv_selection_description")}
          </label>
          <label className="header">{translate("apv_header")}</label>
        </Stack> : void(0)
      }
       <Stack direction={!parentToChild ? "row": "column"} spacing={2} className="date_section">
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
              label={translate("start_date")}
              value={fromDate}
              inputFormat="dd.MM.yyyy"
              onChange={newValue => {
                setFromDate(newValue);
              }}
              renderInput={params => (
                <TextField onKeyUp={validateFromDate} {...params} />
              )}
            />
          </LocalizationProvider>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
               label={translate("to_date")} 
              value={toDate}
              inputFormat="dd.MM.yyyy"
              onChange={newValue => {
                setToDate(newValue);
              }}
              renderInput={params => (
                <TextField  {...params} />
              )}
            />
          </LocalizationProvider>
        </Stack>

        <Stack spacing={2} direction="column" className={!parentToChild ? "market_section": "market_section_xs"}>
          <FormControl>
            <InputLabel id="model-multiple-chip-label">{translate("model_series")}</InputLabel>
            <Select
              labelId="model-multiple-chip-label"
              id="model-multiple-chip"
              multiple
              value={model}
              onChange={handleModelChange}
              input={<OutlinedInput id="model-multiple-chip" label="Model Series" />}
              renderValue={selected => (
                <Box className="drop-box">
                  {selected.map(value => (
                    <Chip key={value} label={value} />
                  ))}
                </Box>
              )}
              MenuProps={MenuProps}
            >
              {modelSeries.map((item: any) => (
                <MenuItem
                  key={`${item.name}-${item.code}`}
                  value={item.name}
                  style={getStyles(item.name, model, theme)}
                >
                  {item.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl>
            <InputLabel id="market-multiple-chip-label">{translate("market")}</InputLabel>
            <Select
              labelId="market-multiple-chip-label"
              id="market-multiple-chip"
              multiple
              value={market}
              onChange={handleMarketChange}
              input={<OutlinedInput id="market-multiple-chip" label="Market" />}
              renderValue={selected => (
                <Box className="drop-box">
                  {selected.map(value => (
                    <Chip key={value} label={value} />
                  ))}
                </Box>
              )}
              MenuProps={MenuProps}
            >
              {markets.map((item: any) => (
                <MenuItem
                  key={item.name}
                  value={item.name}
                  style={getStyles(item.name, market, theme)}
                >
                  {item.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>

        <div className={!parentToChild ? "button_section": "button_section_xs"}>
          <Button variant="contained" onClick={resetFilter}>
          {translate("reset")}
          </Button>
          <Button
            disabled={!fromDate || !isValidFromDate}
            variant="contained"
            onClick={saveAPVFilter}
          >
           {translate("save")}
          </Button>
        </div>
      </div>
    </React.Fragment>
  );
}
