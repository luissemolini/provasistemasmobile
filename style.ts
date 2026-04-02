import { Dimensions, StyleSheet } from "react-native";
import { themas } from "./themes";

export const style = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'space-between',

    },
    boxTop: {
        height: Dimensions.get('window').height / 4,
        // backgroundColor: 'red',
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center'


    },
    boxMid: {
        height: Dimensions.get('window').height / 2,
        // backgroundColor: 'green',
        width: '100%',
        paddingHorizontal: 37
    },
    boxBottom: {
        height: Dimensions.get('window').height / 4,
        //backgroundColor: 'blue',
        width: '100%',
        alignItems: 'center',
    },
    text: {
        fontWeight: 'bold',
        marginTop: 40,

        fontSize: 18,
    },
    titleInput: {
        marginLeft: 5,
        color: themas.colors.gray,
        marginTop: 20,
    },
    boxInput: {
        width: '100%',
        height: 40,
        borderWidth: 1,
        borderRadius: 40,
        marginTop: 10,
        flexDirection: "row",
        alignItems: 'center',
        paddingHorizontal: 10,
        backgroundColor: themas.colors.lightgray,
        borderColor: themas.colors.lightgray,
    },
    input: {
        height: '100%',
        width: '90%'
    },

    button: {
        width: 200,
        height: 50,
        alignItems: 'center',
        justifyContent: 'flex-end', 
        paddingBottom: 30,
        backgroundColor: themas.colors.primary,
        borderRadius: 40,
        shadowColor: "#000",
        shadowOffset: {
	    width: 0,
	    height: 6,
        
    },
    shadowOpacity: 0.39,
    shadowRadius: 8.30,

    elevation: 13,

    },

    textButton:{
        fontSize:16,
        color: '#ffff',
        fontWeight: 'bold',

    },
    textBottom:{
        fontSize: 16,
        color: themas.colors.gray,

    }

})

