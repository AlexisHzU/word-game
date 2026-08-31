
import { Text, View } from "react-native";
import { useEffect, useState, useContext } from "react";

import Game from "../../src/components/game.jsx";
import { config_context } from "../../src/context/context.jsx"


export default function Supervivencia(){
    //configuraciones de la partida del jugador (context)
    const {config, set_config} = useContext(config_context)
    const config_sv = config["supervivencia"]
    
    const correct = (valor) => {
        set_correcto(valor)
    }
    
    const [vidas, set_vidas] = useState(config_sv["vidas"])
    const [rondas, set_rondas] = useState(0);
    const [cantidad, set_cantidad] = useState(config_sv["cantidad"]);
    const [correcto, set_correcto] = useState(null)
    
    useEffect(() =>{
        if (correcto == true){
            set_rondas(prev => prev + 1)
        }else if (correcto == false){
            set_vidas(prev => prev - 1)
        }
        set_correcto(null)
    },[correcto])
    
    return(
        <View style={{margin: 25}}>
            <View>
                <Text>Vidas: {vidas}</Text>
                <Text>Llevas {rondas} acertadas</Text>
                <Text>Victoria {cantidad}</Text>
            </View>
            
            <View>
                <Game is_correct={correct}/>
            </View>
            
            {vidas === 0 ?
                <View>
                    <Text>Haz perdido puto malo</Text>
                </View>
            :null}
            
            {rondas >= cantidad ? 
            <View>
                <Text>Haz ganado felicidades</Text>
            </View>
            :null}
            
        </View>
    )
}