
import { Text, View, TextInput, Pressable } from "react-native";
import { useEffect, useState, useContext, useRef } from "react";

import { save, read } from "../src/functions/async_storage.js";
import { config_context } from "../src/context/context.jsx";

export default function Opciones(){
    const {config, set_config} = useContext(config_context)
    
    const capitalizar = (word) => {
        return word.charAt(0).toUpperCase() + word.slice(1);
    }
    
    const [safe, set_safe] = useState(false)
    const input_ref = useRef(null)
    
    useEffect(() => {
        const promise = async () => {
            const data = await read("config")
            if (data == true){
                await save("config", config)
            }else {
                set_config(data)
            }
        }
        promise()
    }, [])
    
    useEffect(() => {
        const promise = async () => {
            await save("config", config)
        }
        
        if (safe){
            input_ref.current?.clear()
            promise()
        }
        set_safe(false)
    }, [safe])
    
    return(
        <View style={{margin: 25}}>
            <Text>Configuracion de los juegos</Text>
            <View>
                {Object.keys(config).map((key) => (
                    <View key={key}>
                        {/*titulos de cada modo */}
                        <Text>{capitalizar(key)}</Text>
                        {/*segundo map para recorrer las cantidades de los juegos */}
                        {Object.keys(config[key]).map((son) => (
                            <View key={son}>
                                <Text>{capitalizar(son)}: {config[key][son]}</Text>
                                
                                <TextInput 
                                onSubmitEditing={(e) => {
                                    //reemplaza cualquier signo, text, para evitar errores
                                    var numero = Number(
                                        e.nativeEvent.text.replace(/\D/g, "")
                                    );
                                    //cambia el valor del config en el lugar exacto
                                    set_config(prev => {
                                        var new_data = {...prev}
                                        new_data[key][son] = numero
                                        return new_data
                                    })
                                    //para que se guarde la informacion del usuario
                                    set_safe(true)
                                }}
                                
                                ref={input_ref}
                                keyboardType="numeric"
                                placeholder={`Escribe aqui para cambiarlo`}
                                />
                            </View>
                        ))}
                        
                    </View>
                ))}
                
            </View>
        </View>
    )
}