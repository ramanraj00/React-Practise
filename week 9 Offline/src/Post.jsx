const style = { width:200, height:100, backgroundColor:"rgba(168, 232, 200, 0.4)", borderRadius:10, borderWidth:2, borderWidth:1,} 
  export function PostComponent({name,subTitle,time,image,description}){
    return <div style={style} >
     <div style={{display:"flex", margin:5,}} >
    <img src={image} style={{
      width:40,
      height:40,
      borderRadius:20, 
      paddingTop:4
    }}  />

    <div style={{fontSize:10 , marginLeft:13, marginTop:5}}>
        <b>{name}</b>
        <div>{subTitle} </div>
       {time !== undefined && <div style={{display:"flex"}}>
         
           <div>{time}</div>
           <img src={"https://www.shutterstock.com/image-vector/clock-icon-trendy-flat-style-600nw-674379841.jpg" } style={{width:10,height:10}} />
           
        </div>}
       
    </div> 
    </div>

     <div style={{fontSize:12, margin:5}} >
      {description}</div>
    </div>
    }
  