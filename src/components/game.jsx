
import { Pressable, Text, TextInput, View } from "react-native";
import { get_words } from "../functions/gestor_sql.js";
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";

export default function Classic({ is_correct }){
    //Obtiene y establece toda la infomacion al pasar a la sigte ronda
    const get_items = () => {
        const data = get_words("spanish", "letras", "palabras");
        set_letter(data["letras"])
        set_words(data["palabras"])
    }
    
    const [word, set_words] = useState([]);
    const [letter, set_letter] = useState("");
    const [text, set_text] = useState("");
    const [submit, set_submit] = useState(false);
    const [correct, set_correct] = useState(null);
    const [reset, set_reset] = useState(false);
    
    const input_focus = useRef(null);
    
    useEffect(() => {
        get_items()
    }, [])
    
    //verifica que la palabra exista en el SQL de las letras
    useEffect(() => {
        //manda al padre si es correcto o no :)
        is_correct(correct)
        
        if (submit){
            if (word.includes(text)){
                set_correct(true)
            }else {
                set_correct(false)
            }
        }
        set_submit(false)
    }, [submit])
    
    //Reinicia el juego para iniciar la sigte ronda.
    useEffect(() => {
        get_items()
        set_text("")
        set_submit(false)
        set_correct(null)
        set_reset(false)
        
        //obtiene el focus del cliente nuevamente
        input_focus.current.focus();
    }, [reset])
    
    return(
        <View style={{margin: 30}}>
            <View>
                <Text>Las letras son: {letter}</Text>
            </View>
            <View>
                <Text>Palabra para ganar es: {word[0]}</Text>
            </View>
            
            <TextInput 
            placeholder="Escribe aqui"
            onChangeText={write => set_text(write)}
            value={text}
            onSubmitEditing={() => {
            set_text(text.toLowerCase())
            set_submit(true)}}
            ref={input_focus}
            
            autoCorrect={false}
            spellCheck={false}
            autoFocus={true}
            />
            
            {correct == true ? 
                <View>
                    <Text>HAZ ACERTADO OSTIA TIO :D</Text>
                    
                    <Pressable onPress={() => {set_reset(true)}}>
                        <View>
                            <Text>Siguiente</Text>
                        </View>
                    </Pressable>
                </View>
            :null}
            
            {correct == false ? 
                <View>
                    <Text>INCORRECTOOOOOO VAYA MALO</Text>
                    
                    <Pressable onPress={() => {set_reset(true)}}>
                        <View>
                            <Text>Siguiente</Text>
                        </View>
                    </Pressable>
                </View>
            :null}
        </View>
    )
}