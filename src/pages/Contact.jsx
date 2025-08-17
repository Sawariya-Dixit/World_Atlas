export const Contact  = ()=>{

    const handleFormSubmit = (formData)=>{
         const formInputData = Object.fromEntries(formData.entries());
         console.log(formInputData);
    }
    return (
        <section className="section-contact">
            <h2 className="container-title">Contact Us</h2>


<div className="contact-wrapper container">


  <form action={handleFormSubmit}>
                <input type="text" 
                required
                autoComplete="off"
                placeholder="Enter your Name"
                name="username" />

                <input type="email" 
                required
                autoComplete="off"
                placeholder="Enter your Name"
                name="email" />
                
                <textarea
                 className="form-control"
                 rows='10'
                 placeholder="Enter your Message"
                 required
                 name="message"
                 autoComplete="false"
                 >


                 </textarea>


                 <button type="submit">Send</button>
               
            </form>
          </div>

          
        </section>
    )
}