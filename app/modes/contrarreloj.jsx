
import { Text, View } from "react-native";
import { useEffect, useState, useContext } from "react";

import Game from "@/src/components/game.jsx";
import { config_context } from "@/src/context/context.jsx";
import { style } from "@/src/style/global.jsx";
import Router_button from "@/src/components/router_button.jsx";

export default function Contrarreloj(){
    const {config, set_config} = useContext(config_context);
    const config_cr = config["contrarreloj"];
    
    const correct = (valor) => {
        if ((valor == true) || (valor == false)){
            set_correcto(valor)
            set_contador(prev => prev + 1)
        }
    }
    
    const [cronometro, set_cronometro] = useState({"m": 0, "s": 0});
    const [contador, set_contador] = useState(0);
    const [cantidad, set_cantidad] = useState(config_cr["cantidad"]);
    const [correcto, set_correcto] = useState(null);
    const [bucle, set_bucle] = useState(null);
    
    useEffect(() => {
        var intervalo = setInterval(() => {
            set_cronometro(prev => {
                let new_data = {...prev}
                new_data["s"] += 1
                
                if (new_data["s"] >= 60){
                    new_data["s"] = 0
                    new_data["m"] += 1
                }
                return new_data
            })
        },1000)
        set_bucle(intervalo)
    }, [])
    
    useEffect(() => {
        //aumentar reloj
        if (correcto == false){
            set_cronometro(prev => {
                let new_data = {...prev}
                new_data["s"] += config_cr["penalizacion"]
                
                if (new_data["s"] >= 60){
                    new_data["s"] = 0
                    new_data["m"] += 1
                }
                return new_data
            })
        }
        
        set_correcto(null)
    }, [correcto])
    
    useEffect(() => {
        if (contador == cantidad){
            clearInterval(bucle)
            
            return async () => {
                clearInterval(bucle);
            }
        }
    }, [contador])
    
    return(
        <View style={style.main_menu}>
            <View style={style.content}>
                <Text style={{...style.text, backgroundColor: "red"}}>Puntos: {contador}</Text>
                <View style={{ width: "30%"}}>
                    <Router_button 
                    Text_router={"/"}
                    url_img={"volver"}
                    />
                </View>
            </View>
            <View style={style.content}>
                <Text style={{...style.text, width: "55%", top: 10, backgroundColor: "green"}}>Meta: {cantidad}</Text>
                <Text style={{...style.text,width: "35%", top: 10, backgroundColor: "lime"}}>{cronometro["m"]}:{cronometro["s"]}</Text>
            </View>
            <Game is_correct={correct}/>
            
            {contador >= cantidad ? 
            <View style={style.win_menu}>
                <Text style={{...style.text, width: "65%", alignSelf: "center", borderWidth: 0}}>
                        ¡¡ Ganaste !!</Text>
                
                <Router_button 
                    Text_router={"/"}
                    url_img={"volver"}
                    />
                
            </View>
            :null}
        </View>
    )
}