import React from 'react';
import {
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const App = () => {

  const categories = [
    {id:'1', name:'Books', icon:'📚'},
    {id:'2', name:'Music', icon:'🎵'},
    {id:'3', name:'Movies', icon:'🎬'},
    {id:'4', name:'Games', icon:'🎮'},
    {id:'5', name:'Travel', icon:'✈️'},
    {id:'6', name:'Food', icon:'🍔'}
  ];

  return (
    <View style={styles.container}>

      <FlatList
        data={categories}
        numColumns={2}
        keyExtractor={(item)=>item.id}

        renderItem={({item}) => (
          <TouchableOpacity
            style={styles.card}
            onPress={()=>Alert.alert("Selected", item.name)}
          >
            <Text style={styles.icon}>{item.icon}</Text>
            <Text style={styles.text}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />

    </View>
  );
};

const styles = StyleSheet.create({

  container:{
    flex:1,
    padding:10
  },

  card:{
    flex:1,
    backgroundColor:'#f2f2f2',
    margin:10,
    height:120,
    justifyContent:'center',
    alignItems:'center',
    borderRadius:10,
    elevation:4
  },

  icon:{
    fontSize:30
  },

  text:{
    marginTop:10,
    fontSize:16
  }

});

export default App;