import React from 'react';
import { Alert, FlatList, Text, TouchableOpacity, View } from 'react-native';

export default function App() {

  const users = [
    {id:'1', name:'Ravi'},
    {id:'2', name:'Anu'},
    {id:'3', name:'John'},
    {id:'4', name:'Meena'}
  ];

  return (
    <View style={{flex:1, marginTop:40, backgroundColor:'#fff'}}>

      <FlatList
        data={users}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <TouchableOpacity
            style={{padding:15, borderBottomWidth:1}}
            onPress={() => Alert.alert("Selected", item.name)}
          >
            <Text style={{fontSize:18}}>{item.name}</Text>
            <Text>Role: Developer</Text>
          </TouchableOpacity>
        )}
      />

    </View>
  );
}