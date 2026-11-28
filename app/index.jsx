import { View, Text, Image } from "react-native";
import { useState } from "react";
import Router_button   from "../src/components/router_button.jsx";

import Loading from "../src/components/loading.jsx";
import { style } from "../src/style/global.jsx";

export default function Home(){
    const logo = require("../assets/imgs_buttons/logo.png")
    return(
        <View style={style.main_menu}>
            <Image
            source={logo}
            style={{ width: '100%', height: "15%"}}
            resizeMode="contain"
            />
            
            <View style={{flex: 1, flexDirection: "row"}}>
                <Router_button 
                Text_router={"./modes/classic"}
                url_img={"clasico"}
                /> 
                
                <Router_button 
                Text_router={"./modes/contrarreloj"}
                url_img={"contrarreloj"}
                />
            </View>
            
            <View style={{flex: 1, flexDirection: "row"}}>
                <Router_button 
                Text_router={"./modes/supervivencia"}
                url_img={"supervivencia"}
                />
                <Router_button 
                Text_router={"./modes/bomb"}
                url_img={"bomb"}
                />
            </View>
            
            <View style={{flex: 1, flexDirection: "row"}}>
                <Router_button 
                Text_router={"./modes/ultima_letra"}
                url_img={"ultima"}
                />
                
                <Router_button 
                Text_router={"/opciones"}
                url_img={"opciones"}
                />
            </View>
        </View>
    )
}