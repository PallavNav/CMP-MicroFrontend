/** @format */
/**
 * @author Nav Pallav
 * @Refactored Nav Pallav (From .js to .tsx)
 * @description Dashboard code goes here
 * @additionalNotes Dashboard code goes here
 */

import React from "react";
import "./dashboard.scss"

type AppState = {}
type AppProp = {}

class Dashboard extends React.Component<AppProp, AppState> {
    constructor(props:AppProp) {
        super(props);
    }

    render() {
        return (
        <div>
            <div>
                <h2 className="pdl-2">CMP Dashboard1</h2>
            </div>
        </div>
        )
    }
}

export default Dashboard;
