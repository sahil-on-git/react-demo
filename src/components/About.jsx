import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import fetchRecipe from "../services/fullrecipe.api.js";

function About() {
    const [recipes, setRecipes] = useState([])
    const navigate = useNavigate()

    async function fetchData() {
        const response = await fetchRecipe();
        setRecipes(response?.data?.recipes)
    }

    function handleNavigate(id){
        navigate(`/fullrecipe/${id}`)
    }

    useEffect(() => {
        fetchData()
    }, [])


    return <>
        <div className="container-fluid">
            <div className="row">
                {recipes.length > 0 && recipes.map((ele) => (
                    <div className="col-3 mt-3 justify-content-around" key={ele.id}>
                        <div className="card" style={{width: "95%"}}>
                            <img src={ele.image} className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title">{ele.name}</h5>
                                <ol>
                                    {ele?.instructions?.map((ins, index) => (
                                        <li key={index}>{ins}</li>
                                    ))}
                                </ol>
                                <button className="btn btn-primary" onClick={() => {handleNavigate(ele.id)}}>View Full Recipe</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </>
}

export default About