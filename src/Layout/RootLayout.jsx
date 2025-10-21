import React from 'react';
import { Outlet } from 'react-router';
import Sidebar from '../Components/Sidebar/Sidebar';


const RootLayout = () => {
    return (
        <div  >
            <Sidebar></Sidebar>
        </div>
    );
};

export default RootLayout;