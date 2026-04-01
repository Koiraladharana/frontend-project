import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { RouterProvider } from "react-router/dom";
import { createBrowserRouter } from "react-router";
import Home from './component/pages/Home';
import Header from './component/Header';
import About from './component/pages/About';
import Contact from './component/pages/Contact';
import Card from './component/pages/Students-card';
import Fulldetails from './component/pages/Student-fulldetails';
import './index.css'
import Layout from './component/Layout';


const router = createBrowserRouter([
  {
    path: "/",
    element: (<> <Layout /><Home /></>),
  },
  {
    path:"/about",
    element: (<> <Layout /> <About /></>)
  },
  {
    path: "/contact",
    element: (<><Layout /> <Contact /></>)
  },
  {
    path: "/cards",
    element: (<><Layout /><Card /></>)
  },
  {
    path: "/cards/:slug",
    element: (<><Layout /><Fulldetails /></>)
  },
  {
    path: "*", element: (<>Page Not Found</>)
  }
]);

function App() {
  return <RouterProvider router={router} />;
  
}

export default App
