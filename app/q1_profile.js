import React from 'react';
import { Alert, Button, FlatList, Image, Text, View } from 'react-native';

export default function App() {
  const data = [
    {id:'1', label:'Name: Nish'},
    {id:'2', label:'Role: Developer'},
    {id:'3', label:'Skills: React Native'}
  ];

  return (
    <View style={{flex:1, alignItems:'center', justifyContent:'center', backgroundColor:'#dbeafe'}}>

      <Image 
        source={{uri:'https://picsum.photos/100'}} 
        style={{width:100, height:100, borderRadius:50}}
      />

      <FlatList
        data={data}
        keyExtractor={i=>i.id}
        renderItem={({item}) => <Text>{item.label}</Text>}
      />

      <Button title="Edit Profile" onPress={() => Alert.alert("Edit clicked")} />

    </View>
  );
}