import axios from "axios"
import { getProducts } from "../reducers/ProductReducer";





export const asyncgetproducts = () => async (dispatch, getState) => {

    // console.log(getState())
    try {
        const response = await axios.get("https://fakestoreapi.com/products");

        // here we have data of products that is sync data 

        dispatch(getProducts(response.data))

    } catch (error) {

        console.log(error)
    }
}


