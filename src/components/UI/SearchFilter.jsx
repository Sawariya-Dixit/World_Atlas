import '../../App.css'

export const SearchFilter = ({search , setSearch , filter , setFilter,data , setData })=>{


    const handleInputChange = (e)=>{
          
       e.preventDefault();
       setSearch(e.target.value)
    }
    const handleSelectChange = (e)=>{
        e.preventDefault();
        setFilter(e.target.value)
    }

     const sortCountries = (val)=>{
      const sortCountry = [...data].sort((a,b)=>{
        return val === 'asc'
        ? a.name.common.localeCompare(b.name.common)
        : b.name.common.localeCompare(a.name.common);
      })
      setData(sortCountry);
     }

    return (
        <section className="section-searchFilter container">

     <input type="text" 
     placeholder="search" 
     value={search} 
     onChange={handleInputChange} />
         
      
       <div>
        <button onClick={()=> sortCountries('asc')}>ASC</button>
       </div>
  
     <div>
        <button onClick={()=> sortCountries('desc')}>Desc</button>
       </div>

     <div>
        <select className="select-section" value={filter}
        onChange={handleSelectChange} >
            <option value="all">All</option>
            <option value="Africa">Africa</option>
            <option value="Americans">Americans</option>
            <option value="Asia">Asia</option>
            <option value="Europe">Europe</option>
            <option value="Oceania">Oceania</option>
        </select>
     </div>

        </section>
    )
}