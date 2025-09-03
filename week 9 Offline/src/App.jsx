import { useState } from "react"
function App() {

  return (
  <div style={{height:"100vh", display:"flex",justifyContent:"center" , backgroundColor:"#dfe6e9"}}>
    <ToggleMessage/>
  </div>
  )
}
  
const ToggleMessage = () => {
  const [isVisble, setIsVisble] = useStae(false)

  return (
    <div>
      <button onClick={()=> setIsVisble(!isVisble)}>Toggle Message</button>
      {isVisble && <p>This message is conditionally rendered!</p>}
    </div>
  );
};
 


























// const style = { width:200, height:100, backgroundColor:"rgba(168, 232, 200, 0.4)", borderRadius:10, borderWidth:2, borderWidth:1,} 
  // function PostComponent({name,subTitle,time,image,description}){
  //   return <div style={style} >
  //    <div style={{display:"flex", margin:5,}} >
  //   <img src={image} style={{
  //     width:40,
  //     height:40,
  //     borderRadius:20, 
  //     paddingTop:4
  //   }}  />

  //   <div style={{fontSize:10 , marginLeft:13, marginTop:5}}>
  //       <b>{name}</b>
  //       <div>{subTitle} </div>
  //      {time !== undefined && <div style={{display:"flex"}}>
         
  //          <div>{time}</div>
  //          <img src={"https://www.shutterstock.com/image-vector/clock-icon-trendy-flat-style-600nw-674379841.jpg" } style={{width:10,height:10}} />
           
  //       </div>}
       
  //   </div> 
  //   </div>

  //    <div style={{fontSize:12, margin:5}} >
  //     {description}</div>
  //   </div>
  //   }
  
    //  <div>
    //   <div>
    //     <PostComponent
    //     name="100xDevs"
    //       subTitle="120k followers"
    //       time="2h"
    //       image="https://pbs.twimg.com/profile_images/1877817218244775936/zYaaUHgY_400x400.jpg"
    //       description="This is my first post component!"/>
    //     <br />
    //   </div>
    //   <div>
    //      <PostComponent
    //      name="100xHex"
    //      subTitle="Promoted"
    //       image="https://pbs.twimg.com/profile_images/1877817218244775936/zYaaUHgY_400x400.jpg"
    //       description="This is my first post component!"/>
    //      <br />
    //   </div>
      
    //  </div>
 

export default App
