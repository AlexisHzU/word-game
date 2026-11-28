import { View, Text, Pressable } from "react-native";
import { useEffect, useState, useContext } from "react";

import Game from "@/src/components/game.jsx";
import { config_context } from "@/src/context/context.jsx";
import { style } from "@/src/style/global.jsx";
import Router_button from "@/src/components/router_button.jsx";

export default function Bomb(){
    const {config, set_config} = useContext(config_context)
    const config_bm = config["bomba de tiempo"]
    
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
        <View style={style.main_menu}>
            <View style={{...style.content, gap: "35%"}}>
                <Text style={{...style.text, backgroundColor: "red", width: "35%"}}>{cronometro}</Text>
                <View style={{ width: "30%"}}>
                    <Router_button 
                    Text_router={"/"}
                    url_img={"volver"}
                    />
                </View>
            </View>
            <Text style={{...style.text, width: "72%", top: 10, backgroundColor: "green"}}>Puntos: {contador}</Text>
            <Game is_correct={correct}/>
            
            {bomb == true ? 
            <View>
                <Text>HA EXPLOTAO TU PUNTUACION ES: {contador}</Text>
            </View>
            :null}
        </View>
    )
}