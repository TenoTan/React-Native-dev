import React from 'react';
import { Alert, Button, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <Image 
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} 
        style={styles.image}
      />

      <Text style={styles.title}>Welcome to React Native Lab</Text>

      <Button 
        title="Submit"
        onPress={() => Alert.alert("Button Clicked")}
      />

      <TouchableOpacity 
        style={styles.customButton}
        onPress={() => Alert.alert("Custom Button Pressed")}
      >
        <Text style={{color: '#fff'}}>Custom Action</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'#fff' },
  image: { width:100, height:100 },
  title: { fontSize:20, margin:10 },
  customButton: {
    backgroundColor:'blue',
    padding:10,
    marginTop:10,
    borderRadius:5
  }
});