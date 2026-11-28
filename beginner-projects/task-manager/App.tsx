import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, Button, FlatList, Pressable, StyleSheet } from 'react-native';
type Task = { id: string; text: string; done: boolean };
export default function App() {
  const [text, setText] = useState('');
  const [tasks, setTasks] = useState<Task[]>([]);
  const add = () => { if (!text.trim()) return; setTasks(old => [...old, { id: Date.now().toString(), text: text.trim(), done: false }]); setText(''); };
  return <SafeAreaView style={s.page}><Text style={s.title}>My Tasks</Text><TextInput accessibilityLabel="New task" placeholder="Enter a task" value={text} onChangeText={setText} style={s.input} /><Button title="Add task" onPress={add} /><FlatList data={tasks} keyExtractor={t => t.id} renderItem={({item}) => <View style={s.row}><Pressable accessibilityRole="checkbox" accessibilityState={{checked:item.done}} style={{flex:1}} onPress={() => setTasks(old => old.map(t => t.id === item.id ? {...t, done: !t.done} : t))}><Text style={{textDecorationLine:item.done?'line-through':'none'}}>{item.text}</Text></Pressable><Button title="Delete" onPress={() => setTasks(old => old.filter(t => t.id !== item.id))}/></View>} /></SafeAreaView>;
}
const s = StyleSheet.create({page:{flex:1,padding:24,paddingTop:48,backgroundColor:'#fff'},title:{fontSize:30,fontWeight:'bold'},input:{borderWidth:1,padding:12,marginVertical:16,borderRadius:8},row:{flexDirection:'row',alignItems:'center',paddingVertical:12}});
