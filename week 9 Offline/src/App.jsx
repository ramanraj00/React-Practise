
// import { useEffect, useState } from "react"

// function App (){

// const [currentTab,setCurrentTab] = useState(1);
// const [tabData, setTabData] = useState({});


//     useEffect(() => {
//         console.log(`Send Request to bakendto get data for tab ${currentTab}`);

//         fetch("https://jsonplaceholder.typicode.com/todos/" + currentTab)
//         .then(async res => {
//             const jon = await res.json();
//             setTabData(jon);
//         }) 
//     },[currentTab])

// return <div>
//         <button onClick={()=>setCurrentTab(1)} style={{color:currentTab == 1 ? "red":"black"}}>Todo #1</button>
//         <button onClick={()=>setCurrentTab(2)} style={{color:currentTab == 2 ? "red":"black"}}>Todo #2</button>
//         <button onClick={()=>setCurrentTab(3)} style={{color:currentTab == 3? "red":"black"}}>Todo #3</button>
//         <button onClick={()=>(setCurrentTab(4))}style={{color:currentTab == 4?"red":"black"}}> Todo #4</button>

//         <br />

//           {tabData.title}
//         </div>

      
// }

// export default App


import { useEffect,useState } from "react";

function App(){

    const [showtimer,setShowTimer] = useState(true);

        return <div style={{display:"flex"}}>
            <Card>
                <div>
                  <h1 style={{}}>Hii There</h1>
                  <p style={{fontWeight:600}}>This is some content inside</p>
                </div>
            </Card>

        </div>

}

function Card({children}){
    return (
    <div style={{
        background:"#fffff",
        borderRadius:10,
        color:"black",
        margin:3,
        padding:"20px",
        margin:"10px",
        width:2000,
        height:150,
        border:"1px solid black",
        marginLeft:"1rem",
        boxShadow:"2px 2px 5px rgba(0,0,0,0.4"}}>
            
            {children}
           
    </div>
    );
}

export default App