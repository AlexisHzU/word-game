
import { createContext, useEffect, useState } from "react";
import { save, read } from "../functions/async_storage.js";

export const config_context = createContext();

export function Context_game({ children }){
    const [config, set_config] = useState({
        "contrarreloj": {
            "cantidad": 10,
            "penalizacion": 30,
        },
        "supervivencia": {
            "vidas": 5,
            "cantidad": 20
        },
        "bomb": {
            "tiempo": 60,
            "penalizacion": 2,
            "acertado": 5,
        },
    });
    
    useEffect(() => {
        const promise = async () => {
            const data = await read("config")
            if (data == true){
                await save("config", config)
            }
        }
        promise()
    },[])
    
    
    return(
        <config_context.Provider value={{ config, set_config }}>
            {children}
        </config_context.Provider>
    )
}