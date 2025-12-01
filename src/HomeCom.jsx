const HomeCom=(props)=>
{
    return(

        <>

  <div className="col-md-4">
  <div className="feature-card">
    <img
      src={props.img}
      className="card-img"
    />

    <h2 className="card-title">{props.name}</h2>

    <p className="card-text">
      Fully responsive layout that works on all devices with smooth UI design.
    </p>

    <button className="card-btn">Learn More</button>
  </div>
</div>


            
            
            </>
    )
}

export default HomeCom;