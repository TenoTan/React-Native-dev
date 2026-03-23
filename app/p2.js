import React, { useState } from 'react';
import { StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';

export default function App() {

  const [isAccepted, setIsAccepted] = useState(false);
  const [gender, setGender] = useState('Male');

  return (
    <View style={styles.container}>

      <Text>Gender Selection:</Text>

      {['Male','Female'].map(item => (
        <TouchableOpacity 
          key={item}
          style={styles.radioContainer}
          onPress={() => setGender(item)}
        >
          <View style={styles.radioCircle}>
            {gender === item && <View style={styles.selectedRb}/>}
          </View>
          <Text>{item}</Text>
        </TouchableOpacity>
      ))}

      <View style={styles.switchRow}>
        <Text>Accept Terms</Text>
        <Switch
          value={isAccepted}
          onValueChange={setIsAccepted}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, justifyContent:'center', padding:20, backgroundColor:'#fff' },
  radioContainer:{ flexDirection:'row', alignItems:'center', marginVertical:5 },
  radioCircle:{
    height:20, width:20, borderRadius:10, borderWidth:2, marginRight:10
  },
  selectedRb:{
    width:10, height:10, borderRadius:5,
    backgroundColor:'black', alignSelf:'center', marginTop:3
  },
  switchRow:{
    flexDirection:'row', justifyContent:'space-between', marginTop:20
  }
});