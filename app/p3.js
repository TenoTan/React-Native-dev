import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <Text style={{fontSize:18}}>Layout Demo</Text>

      <View style={styles.row}>
        <View style={[styles.box, {backgroundColor:'red', flex:1}]} />
        <View style={[styles.box, {backgroundColor:'blue', flex:2}]} />
        <View style={[styles.box, {backgroundColor:'green', flex:1}]} />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, justifyContent:'center', padding:10, backgroundColor:'#fff' },
  row:{ flexDirection:'row', marginTop:20 },
  box:{ height:50 }
});