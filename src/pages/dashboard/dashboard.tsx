/** @format */
/**
 * @author Nav Pallav
 * @Refactored Nav Pallav (From .js to .tsx)
 * @description Dashboard code goes here
 * @additionalNotes Dashboard code goes here
 */


import "./dashboard.scss";
import Typography from "@mui/material/Typography";

const Dashboard = () => {
  return (
    <div
      style={{
        background: "#fff",
        padding: "200px 20px 20px 20px",
        textAlign: "center",
        height: "618px",
      }}
    >
      {" "}
      <Typography variant="h2" gutterBottom component="div">
         CMP Dashboard
      </Typography>
    </div>
  );
};
export default Dashboard;

