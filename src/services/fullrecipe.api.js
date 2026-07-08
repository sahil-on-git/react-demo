import axios from "axios";
 async function fetchRecipe(){
   
    const API = "https://dummyjson.com/recipes";
    const response = await axios.get(API);
    return response;
}

export default fetchRecipe;