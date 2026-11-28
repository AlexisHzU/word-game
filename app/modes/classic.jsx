import { Keyboard, Pressable, Text, View } from "react-native";
import { useEffect, useState, useContext } from "react";

import Game from "@/src/components/game.jsx";
import { config_context } from "@/src/context/context.jsx"
import Router_button from "@/src/components/router_button.jsx";
import { style } from "@/src/style/global.jsx";

export default function Classic(){
    const {config, set_config} = useContext(config_context);
    const config_c = config["clasico"];
    
    const correct = (valor) => {
        set_correcto(valor);
    }
    
    const [rondas, set_rondas] = useState(0)
    const [cantidad, set_cantidad] = useState(config_c["cantidad"])
    const [correcto, set_correcto] = useState(null);
    
    useEffect(() => {
        if (correcto){
            set_rondas((prev) => {
                let num = prev + 1
                if (num >= cantidad){
                    Keyboard.dismiss();
                }
                return num;
            })
        }
    }, [correcto])
    
    return(
        <View style={style.main_menu}>
            <View style={style.content}>
                <Text style={{...style.text, backgroundColor: "red"}}>Puntos: {rondas}</Text>
                <View style={{ width: "30%"}}>
                    <Router_button 
                    Text_router={"/"}
                    url_img={"volver"}
                    />
                </View>
            </View>
            <Text style={{...style.text, width: "55%", top: 10, backgroundColor: "green"}}>Meta: {cantidad}</Text>
            
            <Game is_correct={correct}/>
            
            {rondas >= cantidad ? 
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