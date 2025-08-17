import { NavLink, useRouteError } from "react-router-dom"

export const Error = ()=>{
    const error = useRouteError();
    console.log(error);
    return(
        <>
        
        <NavLink to="/">
        <button>Go Home</button>
        </NavLink>
        
        </>

    )
}