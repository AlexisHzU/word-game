import { View, Text, Pressable } from "react-native";
import { useEffect, useState, useContext } from "react";


import Game from "../../src/components/game.jsx";
import { config_context } from "../../src/context/context.jsx";

export default function Bomb(){
    const {config, set_config} = useContext(config_context)
    const config_bm = config["bomb"]
    
    
    const correct  = (valor) => {
        set_correcto(valor)
    }
    const [cronometro, set_cronometro] = useState(config_bm["tiempo"])
    const [contador, set_contador] = useState(0)
    const [bomb, set_bomb] = useState(false)
    const [correcto, set_correcto] = useState(null)
    const [bucle, set_bucle] = useState(null)
    
    useEffect(() => {
        var intervalo = setInterval(() => {
            set_cronometro(prev => {
                var new_data = prev - 1
                
                if (new_data <= 0){
                    set_bomb(true)
                }
                return new_data
            })
        },1000)
        set_bucle(intervalo)
    }, [])
    
    useEffect(() => {
        if (correcto){
            set_cronometro(prev => prev + config_bm["acertado"])
            set_contador(prev => prev + 1)
        }
        if (!correcto){
            set_cronometro(prev => prev - config_bm["penalizacion"])
        }
    }, [correcto])
    
    useEffect(() => {
        if (bomb){
            clearInterval(bucle)
            
            return () => {
                clearInterval(bucle)
            }
        }
    }, [bomb])
    
    return(
        <View style={{ margin: 25 }}>
            <View>
                <Text>La bomba explotara en: {cronometro}</Text>
                <Text>Acertados: {contador}</Text>
            </View>
            
            
            <View>
                <Game is_correct={correct}/>
            </View>
            
            {bomb == true ? 
            <View>
                <Text>HA EXPLOTAO TU PUNTUACION ES: {contador}</Text>
            </View>
            :null}
        </View>
    )
}