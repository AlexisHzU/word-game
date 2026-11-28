
import { useSQLiteContext } from "expo-sqlite";
import { Pressable, Text, TextInput, View } from "react-native";
import { useEffect, useRef, useState } from "react";

import { style } from "../style/global.jsx";

export default function Classic({ is_correct }){
    const db = useSQLiteContext();
    
    const set_all_words = () => {
        const row = db.getFirstSync(`
        SELECT letras, palabras
        FROM diccionario
        ORDER BY RANDOM()
        LIMIT 1
        `);
        
        row["palabras"] = JSON.parse(row["palabras"]);
        set_letter(row["letras"])
        set_words(row["palabras"])
    }
    
    const [word, set_words] = useState([]);
    const [letter, set_letter] = useState("");
    const [text, set_text] = useState("");
    const [submit, set_submit] = useState(false);
    const [correct, set_correct] = useState(null);
    const [reset, set_reset] = useState(false);
    
    const input_focus = useRef(null);
    
    useEffect(() => {
        //Obtiene y establece toda la infomacion al pasar a la sigte ronda
        set_all_words();
    }, [])
    
    //verifica que la palabra exista en el SQL de las letras
    useEffect(() => {
        //manda al padre si es correcto o no :)
        is_correct(correct, text)
        
        if (submit){
            if (word.includes(text)){
                set_correct(true)
            }else {
                set_correct(false)
            }
        }
        set_submit(false)
        set_reset(true)
    }, [submit])
    
    //Reinicia el juego para iniciar la sigte ronda.
    useEffect(() => {
        //Obtiene y establece toda la infomacion al pasar a la sigte ronda
        set_all_words();
        
        //START AGAIN THE GAME
        set_text("")
        set_submit(false)
        set_correct(null)
        set_reset(false)
        
        //obtiene el focus del cliente nuevamente
        input_focus.current.focus();
    }, [reset])
    
    return(
        <View style={style.main_menu}>
            <View style={{ paddingBottom: "10%" }}>
                <Text style={{...style.text, width: "40%", alignSelf: "center"}}>{letter}</Text>
            </View>
            
            <TextInput 
            placeholder="Escribe aqui"
            onChangeText={write => set_text(write)}
            value={text}
            onSubmitEditing={() => {
            set_text(text.toLowerCase())
            set_submit(true)}
            }
            ref={input_focus}
            
            style={style.input}
            autoCorrect={false}
            spellCheck={false}
            autoFocus={true}
            />
        </View>
    )
}