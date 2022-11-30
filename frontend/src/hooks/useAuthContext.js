import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";

export const useAuthContext = () =>{
    const context = useContext(AuthContext);

    if(!context){
        throw Error('must be used within auth context provider')
    }

    return context

}