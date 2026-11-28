import { Text, View } from "react-native";
import { useState, useEffect, useContext } from "react";

import Game from "@/src/components/game.jsx";
import { config_context } from "@/src/context/context.jsx"
import { style } from "@/src/style/global.jsx";
import Router_button from "@/src/components/router_button.jsx";

export default function Ultima_letra(){
    const {config, set_config} = useContext(config_context);
    const config_sv = config["ultima letra"];
    
    const correct = (valor, text) => {
        set_correcto(valor)
        set_word(text)
    }
    
    const [vidas, set_vidas] = useState(config_sv["vidas"])
    const [rondas, set_rondas] = useState(0);
    const [cantidad, set_cantidad] = useState(config_sv["cantidad"]);
    const [correcto, set_correcto] = useState(null)
    
    const [ultimas, set_ultimas] = useState([]);
    const [word, set_word] = useState("")
    
    useEffect(() => {
        let len = ultimas.length;
        
        if (correcto == true){
            set_ultimas(prev => [...prev, word]);
            if (len != 0){
                let last_word = ultimas[len - 1];
                
                if (last_word[last_word.length - 1] != word[0]){
                    set_vidas(prev => prev - 1);
                }else {
                    set_rondas(prev => prev + 1);
                }
            }else {
                set_rondas(prev => prev + 1);
            }
        }else if (correcto == false){
            set_vidas(prev => prev - 1)
        }
        set_correcto(null)
    },[correcto])
    
    return(
        <View style={style.main_menu}>
            <View style={style.content}>
                <Text style={{...style.text, backgroundColor: "red"}}>Vida: {vidas}</Text>
                <View style={{ width: "30%"}}>
                    <Router_button 
                    Text_router={"/"}
                    url_img={"volver"}
                    />
                </View>
            </View>
            
            <View style={style.content}>
                <Text style={{...style.text, backgroundColor: "green", top: 10, width: "58%"}}>puntos: {rondas}</Text>
                <Text style={{...style.text, backgroundColor: "gray", top: 10}}>{ultimas[ultimas.length - 1]}</Text> 
            </View>
            <Text  style={{...style.text, backgroundColor: "green", top: 20, width: "50%"}}>Meta: {cantidad}</Text>
            
            <Game is_correct={correct}/>
            
            {vidas === 0 ?
                <View>
                    <Text>Haz perdido puto malo</Text>
                </View>
            :null}
            
            {rondas == cantidad ? 
            <View>
                <Text>Haz ganado felicidades</Text>
            </View>
            :null}
            
        </View>
    )
}