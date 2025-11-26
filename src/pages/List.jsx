import React, { useState } from 'react'

const List = () => {
  const[formData,setFormData]=useState({
    title:"",
    excerpt:""
  })
  const addData=async()=>{
         let reqBody=formData
         let apiResponse=await addpost(reqBody)
  }
  return (
    

    <div>
    <h1 className='text-center'>All Post</h1>
    
    <input type="text" placeholder='enter title'  className="form-control w-25 mt-3"onChange={(e)=>setFormData({...formData,title:e.target.value})}/>
    <input type="text"  placeholder='short excerpt'  className="form-control w-25 mt-3" onChange={(e)=>setFormData({...formData,title:e.target.value})}/>
    <button onClick={addData}>Add</button>
    </div>
  )
}

export default List