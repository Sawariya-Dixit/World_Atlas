import { useEffect, useState, useTransition } from "react"
import { getPost } from "../api/PostApi";
import { Loader } from "../components/UI/Loader";
import { CountryCard } from "../components/layout/CountryCard";
import { SearchFilter } from "../components/UI/SearchFilter";

export const Country  = ()=>{

     const [isPending , startTransition]  =  useTransition();
       const [data, setData] = useState([]);  
       const [search , setSearch ] = useState();
       const[filter , setFilter]  = useState("all");

    useEffect(()=>{    
     startTransition( async()=>{
     const res =  await  getPost();
     console.log(res.data);
      setData(res.data); 
       })

    },[])

    if(isPending) return <Loader/>;

     const searchCountry = (country)=>{
      if(search){
return country.name.common.toLowerCase().includes(search.toLowerCase());
     }
     return country
     }

     const filterRegion = (country)=>{
        if(filter === "all" )return country;
        return country.region === filter
     }
const filterCountries =  data.filter((country)=>searchCountry(country) && filterRegion(country))

    return (
       <>
             
             <section className="country-section">
                
                <SearchFilter search={search} setSearch={setSearch} filter={filter} setFilter={setFilter}
                data ={data} setData={setData}/>

                <ul className="grid grid-four-cols">
                    
                    {
                        filterCountries.map((currCountry,index)=>{
                               return(<CountryCard  country={currCountry} key={index}/>)
                        })
                    }
                    
                     </ul>
             </section>

       </>
    )
}