import { Slot, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { useEffect, useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { Context_game } from "@/src/context/context.jsx";

import Fondo_animado from "@/src/components/fondo_animado.jsx";
import { SQLiteProvider } from "expo-sqlite";

export default function _layout(){
    
    return(
        <SafeAreaProvider>
            <SQLiteProvider
            databaseName="palabras.db"
            assetSource={{
                assetId: require("../src/database/palabras.db")
            }}
            >
                <Context_game>
                    <StatusBar style="auto" backgroundColor="white"/>
                    <View style={{flex: 1}}>
                        <Fondo_animado color="black"/>
                        <Slot/>
                    </View>
                </Context_game>
                </SQLiteProvider>
        </SafeAreaProvider>
    )
}