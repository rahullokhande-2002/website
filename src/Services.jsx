import ServicesData from "./ServicesData";
const Services=(props)=>
{
   return (
        <>
        <div className="row">
           <div className="col-md-3">
            <div className="row">
                <div className="col-md-3">
                    {
                     ServicesData.map((value)=>
                    {
                        // name={value.id}
                    })
                    }
                </div>
          

            </div>
           </div>
        </div>
        </>
    )
}

export default Services;