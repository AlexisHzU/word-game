import { StyleSheet } from "react-native";

export const style = StyleSheet.create({
    main_menu: {
        flex: 1,
        marginTop: 35,
        margin: 10
    },
    
    content: {
        flexDirection: "row",
        gap: "10%",
    },
    
    win_menu: {
        position: "absolute",
        width: "100%",
        height: "100%",
        
        borderColor: "black",
        backgroundColor: "gray",
        borderWidth: 5,
        borderRadius: 10
    },
    
    text: {
        fontSize: 42,
        textAlign: "center",
        
        borderColor: "black",
        borderWidth: 5,
        backgroundColor: "gray",
        borderRadius: 10,
    },
    
    text_content: {
        fontSize: 32,
        textAlign: "center",
        
    },
    
    input: {
        fontSize: 40,
        
        borderColor: "black",
        borderWidth: 5,
        backgroundColor: "gray",
        borderRadius: 10
    }
    
})