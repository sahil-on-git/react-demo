import axios from "axios"
import { useState } from "react"

function Form(){

    const [formData, setFromData] = useState({username : "", email : "", mobile : ""})
    const [image, setImage] = useState(null)

    function handleChange(e){
        setFromData({...formData, [e.target.name] : e.target.value})
        setFromData((preval) => {return {...preval, [e.target.name] : e.target.value}})
    }

    function handleFile(e){
        setImage(e.target.files[0])
    }
    const API = ""
    function handleSubmit(e){
        e.preventDefault()
        axios.post(API, {...formData, image}, {
            headers : {
                'Content-Type' : "multipart/form-data"
            }
        })
    }

    return <>
            <form action="" onSubmit={handleSubmit}>
                <input type="text" name="username" value={formData.username} onChange={handleChange}/>
                <input type="text" name="email" value={formData.email} onChange={handleChange}/>
                <input type="text" name="mobile" value={formData.mobile} onChange={handleChange}/>
                <input type="file" onChange={handleFile} />
                <button type="submit">Submit</button>
            </form>
    </>
    
}