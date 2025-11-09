// Styles
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    imageContainer: {
      position: 'relative', 
      width: '100%',
      height: 400,
      marginBottom: 20,
    },
    image: {
      width: '100%',
      height: '100%',
    },
    buttonContainer: {
      position: 'absolute', 
      top: 370,
      left: '96%',
      transform: [{ translateX: -150 }],
    },
    button: {
      backgroundColor: '#101010',
      paddingVertical: 10,
      paddingHorizontal: 15,
      borderRadius: 5,
    },
    buttonText: {
      color: 'white',
      fontSize: 16,
    },
  });
  