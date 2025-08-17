import  './App.css'
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Country } from './pages/Country';
import { Home } from './pages/Home';
import { AppLayout } from './components/layout/AppLayout';
import { Error } from './pages/Error';
import { CountryDetails } from './components/layout/CountryDetails';


const App  = ()=>{


   const router  =  createBrowserRouter([

    {
      path:'/',
      element:<AppLayout/>,
      errorElement:<Error/>,
      children: [
       {
      path:'/',
      element: <Home/>
    },
    {
      path:'about',
      element:<About/>
    },
    {
      path:'Contact',
      element:<Contact/>
    },
    {
      path:'Country',
      element:<Country/>
    },
    {
      path:"Country/:id",
      element:<CountryDetails/>
    }
    
  ]

    }

   
   ])



  return (
   <RouterProvider router={router}></RouterProvider>
  )
}

export default App;