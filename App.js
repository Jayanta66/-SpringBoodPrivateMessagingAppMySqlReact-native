
import React, {useState} from 'react';
import {View, Text, TextInput, Button} from 'react-native';

export default function App(){
  const [msg, setMsg] = useState("");

  return (
    <View style={{padding:20}}>
      <Text>Private Chat App</Text>
      <TextInput placeholder="Type message" value={msg} onChangeText={setMsg}/>
      <Button title="Send" onPress={()=>alert(msg)} />
    </View>
  );
}
