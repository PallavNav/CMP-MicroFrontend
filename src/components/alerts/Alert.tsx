/** @format */
/**
 * @author Nav Pallav
 * @Refactored Nav Pallav (From .js to .tsx)
 * @description Notification code will go here.
 * handle the show and close of the alerts form the parent components. Use the show and hide attribite and pass the same for parent, which
 * will make it resuable.
 * @futureScope To implement it as a array for handling multiple notifications.
 */

import React from "react";
import Snackbar from "@mui/material/Snackbar";
import Stack from "@mui/material/Stack";
import Alert from "@mui/material/Alert";
import AlertTitle from '@mui/material/AlertTitle';
import "./Alert.scss";

function ShowNotification(props: any) {
    let messageToDisplay: String, titleToDisplay: String, severityType: any, keyNumber: any;

    messageToDisplay = props.data.message;
    titleToDisplay = props.data.title;
    severityType = props.data.severity;
    keyNumber = props.data.notificationCount || 0;

    const handleClose = (event: any) => {
      props.onAlertClose();
    };

    return (
        <Stack spacing={2}>
            <Snackbar
                open={props.showToast}
                autoHideDuration={6000}
                anchorOrigin={{
                    vertical: "top",
                    horizontal: "right",
                }}
                key={keyNumber}
                
            >
                <Alert
                    onClose={handleClose}
                    severity={severityType}
                    className="snackbar_width"
                >
                  <AlertTitle>{titleToDisplay}</AlertTitle>
                  {messageToDisplay}
                </Alert>
            </Snackbar>
        </Stack>
    );
}

export default ShowNotification;
