import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Protect({children}){
    const token = localStorage.getItem('token')
    const navigate = useNavigate()
    
    if(token){
        return <>{children}</>
    }else{
        useEffect(() => {
            navigate('/login')
            return
        }, [])
    }
    
}

export default Protect;
