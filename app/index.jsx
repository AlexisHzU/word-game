import { View, Text } from "react-native";
import Router_button   from "../src/components/router_button.jsx";

export default function Home(){
    
    return(
        <View style={{margin: "30"}}>
            <Text>Hola chavales</Text>
            <Router_button 
            Text_button={"Clasico"}
            Text_router={"./modes/classic"}
            /> 
            
            <Router_button 
            Text_button={"Contrarreloj"}
            Text_router={"./modes/contrarreloj"}
            />
            
            <Router_button 
            Text_button={"Supervivencia"}
            Text_router={"./modes/supervivencia"}
            />
            
            <Router_button 
            Text_button={"Palabra Bomba"}
            Text_router={"./modes/bomb"}
            />
            
            <Router_button 
            Text_button={"Records"}
            Text_router={"/records"}
            />
            
            <Router_button 
            Text_button={"Opciones"}
            Text_router={"/opciones"}
            />
            
            <Router_button 
            Text_button={"Politicas de privacidad"}
            Text_router={"/pp"}
            />
            
        </View>
    )
}