import React from "react";
import styles from './home.module.css'
import { LeftSidebar } from "../components/home/LeftSidebar/LeftSidebar";

export default function HomePage(){
    return (
        <div>
            <LeftSidebar />
            <div className={styles.container}>
                <div></div>
            </div>
        </div>
    )
}