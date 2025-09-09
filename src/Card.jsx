
function Card({data}){
 
    return (
    <div style={{width:"250px",backgroundColor:"lightcoral",padding:"10px",borderRadius:"10px"}}>
        <img style={{width:"100%"}} src={data.thumbnail} alt="" />
  
       <h1>{data.title}</h1>

       <p>{data.description}</p>
   </div>
    )
}


export default Card;