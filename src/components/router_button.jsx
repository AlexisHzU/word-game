
import { useRouter } from "expo-router";
import { Pressable, View, Text, Image } from "react-native";
import { style } from "../style/global.jsx";

export default function Router_button({ Text_router, url_img, w="100%", h="100%" }){
    const Router = useRouter();
    //size image is 128x128
    const cargar_img = {
        "clasico": require("../../assets/imgs_buttons/clasico.png"),
        "bomb": require("../../assets/imgs_buttons/palabra_bomba.png"),
        "supervivencia": require("../../assets/imgs_buttons/supervivencia.png"),
        "contrarreloj": require("../../assets/imgs_buttons/contrarreloj.png"),
        "ultima": require("../../assets/imgs_buttons/ultima_letra.png"),
        "opciones": require("../../assets/imgs_buttons/opciones.png"),
        "volver": require("../../assets/imgs_buttons/volver.png")
    }
    
    return(
        <View style={{flex:1, paddingLeft: 6, paddingRight: 6}}>
            <Pressable onPress={() => Router.push(Text_router)}>
                <Image
                source={cargar_img[url_img]}
                style={{ width: w, height: h}}
                resizeMode="contain"
                />
            </Pressable>
        </View>
    )
}