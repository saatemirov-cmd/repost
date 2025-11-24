import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./components/home/Home";

import Events from "./components/events/Events";
import About from "./components/about us/About";
import Cofee from "./components/cofee/Cofee";
import Tour from "./components/tour/Tour";
import Price from "./components/price/Price";
import History from "./components/history/History";
import We from "./components/we/We";
import Menu1 from "./components/menu/Menu1";



export const  myRouter = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                path: '/',
                element: <Home />
            },
            {
                path: 'menu',
                element: <Menu1 />
            },
            {
                path: 'event',
                element: <Events />
            },
            {
                path: 'about',
                element: <About />
            },
            {
                path: 'cofee',
                element: <Cofee />
            },
            {
                path: 'tour',
                element: <Tour />
            },
            {
                path: 'price',
                element: <Price />
            },
            {
                path: 'hist',
                element: <History />
            },
            {
                path: 'we',
                element: <We />
            }
        ]
    }
])