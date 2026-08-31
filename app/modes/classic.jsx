
import { Pressable, Text, TextInput, View } from "react-native";
import Game from "../../src/components/game.jsx";

export default function Classic(){
    
    const correct = (valor) => {
        console.log("se esta actuando bien")
    }
    
    return(
        <View>
            <Game is_correct={correct}/>
        </View>
    )
}