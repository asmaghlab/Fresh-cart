

export default function Footer() {
   
   
  return (
<footer className=" text-center text-lg-start  bg-body-tertiary "> 
  <div className="container text-center text-md-start py-4">
<h4 style={{color:'#212529'}}>Get the freshCart App</h4>
<p className="text-muted mb-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, voluptate!</p>
<div className="d-flex  justify-content-start align-items-center flex-wrap gap-2">
  <input placeholder="Email.. " type="email" className="form-control  col-12 col-lg-6 " id="exampleInputEmail1" aria-describedby="emailHelp"></input>
  <button className="mybtn btn btn-toolbar border-0">Share App Link</button>
</div>

<div className="partner d-flex justify-content-between align-items-center mt-4 border-top border-bottom border-1  py-3">
  <div className="payment">

    <h6 className="mt-4" style={{color:'#212529'}}> Payment Partners</h6>
   <span style={{fontSize:'10px'}}>amazon pay | google pay | paypal | visa </span> 
  </div>
   <div className="app d-flex flex-row gap-3">
    <h6 className="mt-4" style={{color:'#212529'}}> Get With FreshCart</h6>
   
      <div className="d-flex flex-row gap-1 border border-1 rounded-3 px-2 py-1 bg-black justify-content-between align-items-center">
      <i className="fa-brands fa-apple fa-2x " style={{color:'#0aad0a'}}></i>
        <p style={{color:'#fff'}}>App Store</p>
       </div>
    
</div>

</div>

  </div>
</footer>
  )
}
