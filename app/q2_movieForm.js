import React, { useState } from 'react';
import { Alert, Button, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function MovieForm() {
  const [movie, setMovie] = useState('');
  const [rating, setRating] = useState(1);
  const [rec, setRec] = useState(false);

  return (
    <View style={{flex:1, padding:20, justifyContent:'center', backgroundColor:'white'}}>

      <TextInput 
        placeholder="Movie Name"
        value={movie}
        onChangeText={setMovie}
        style={{borderWidth:1, marginBottom:10}}
      />

      <Text>Rating:</Text>
      {[1,2,3,4,5].map(r => (
        <TouchableOpacity key={r} onPress={()=>setRating(r)}>
          <Text>{r} {rating===r?'⭐':''}</Text>
        </TouchableOpacity>
      ))}

      <Text>Recommend</Text>
      <Switch value={rec} onValueChange={setRec} />

      <Button 
        title="Submit" 
        onPress={()=>Alert.alert(movie, `Rating: ${rating}, Recommend: ${rec}`)} 
      />

    </View>
  );
}