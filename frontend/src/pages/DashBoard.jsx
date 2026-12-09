
import { useEffect } from "react";
import socket from "../services/socket";

function DashBoard() {

    useEffect(() => {
        console.log("Dashboard loaded");

        return () => {
            console.log("Dashboard unmounted");
        };
    }, []);

    return (
        <div>
            <h1>Student Dashboard</h1>
            <p>Welcome to student management system</p>
            <p>Check the browser console for socket connection details.</p>
        </div>
    );
}

export default DashBoard;
