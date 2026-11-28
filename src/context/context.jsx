
import { createContext, useEffect, useState } from "react";
import { save, read } from "../functions/async_storage.js";

export const config_context = createContext();

export function Context_game({ children }){
    const [config, set_config] = useState({
        "clasico": {
            "cantidad": 10
        },
        "contrarreloj": {
            "cantidad": 10,
            "penalizacion": 30,
        },
        "supervivencia": {
            "vidas": 5,
            "cantidad": 20
        },
        "bomba de tiempo": {
            "tiempo": 60,
            "penalizacion": 2,
            "acertado": 5,
        },
        "ultima letra": {
            "vidas": 3,
            "cantidad": 7
        }
    });
    
    useEffect(() => {
        const promise = async () => {
            const data = await read("config")
            if (data == null){
                await save("config", config)
            }
            set_config(data);
        }
        promise()
    },[])
    
    
    return(
        <config_context.Provider value={{ config, set_config }}>
            {children}
        </config_context.Provider>
    )
}