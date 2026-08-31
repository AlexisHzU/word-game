import { Slot } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { Context_game } from "../src/context/context.jsx";

export default function _layout(){
    
    
    return(
        <SafeAreaProvider>
            <Context_game>
                <View>
                    <StatusBar style="dark"/>
                    <Slot/>
                </View>
            </Context_game>
        </SafeAreaProvider>
    )
}