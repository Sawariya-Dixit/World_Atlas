import axios from "axios";

 const api = axios.create({
    baseURL: 'https://restCountries.com/v3.1',
 })
// Http get Method 
 export const getPost = ()=>{
    return api.get('/all?fields=name,population,region,capital,flags')
 }

 export const getIndividualData = (name)=>{
      return api.get( `/name/${name}?fullText=true&fields=name,population,region,subregion,capital,tld,currencies,languages,borders,flags`)

 }