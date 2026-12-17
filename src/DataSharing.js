import React,{useState,useEffect} from 'react'
import axios from 'axios'
const DataSharing = () => {
    const [storage,setStorage]=useState(
        {
            id: sessionStorage.getItem("id")||"",
            name: sessionStorage.getItem("name")||"",
            price: sessionStorage.getItem("price")||"",
            des:sessionStorage.getItem("des")||"",
        }
    )
    //const[name,setName]=useState(sessionStorage.getItem("name")||"")
    const handleChange=(e)=>{
        setStorage({...storage,[e.target.name]:e.target.value})
        // setName(e.target.value)
        sessionStorage.setItem(e.target.name,e.target.value)
    }
    const postData=()=>{
      axios.put(`http://localhost:5000/addProduct/${storage.id}`,storage)
    }
    useEffect(()=>{
      axios.get('http://localhost:5000/addProduct')
      .then(res=>console.log(res.data))
    },[])
  return (
    <>
      <form onSubmit={postData}>
        <label>Id</label><input name="id" onChange={handleChange} value={storage.id} /><br/>
         <label>Name</label><input name="name" onChange={handleChange} value={storage.name} /><br/>
         <label>Price</label><input name="price" onChange={handleChange} value={storage.price} /><br/>
        <label>Des</label><input name="des" onChange={handleChange} value={storage.des} /><br/>
      <button type="submit">Post</button>
      
      </form>
    </>
  )
}

export default DataSharing