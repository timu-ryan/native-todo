/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import uuid from 'react-native-uuid';
import { Text, Image, TextInput, StyleSheet, FlatList, View, Pressable } from 'react-native';
import { useState, useEffect } from 'react'
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';

import AsyncStorage from '@react-native-async-storage/async-storage';

type TodoItem = {
  title: string;
  id: string;
}

const STORAGE_KEY = 'todo.app.v1';

function App() {

  const [inputValue, setInputValue] = useState('');
  const [todoList, setTodoList] = useState<TodoItem[]>([]);

  // 1) Load saved todos on first mount
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as TodoItem[];
          setTodoList(parsed);
        }
      } catch (e) {
        console.warn('Failed to load todos', e);
      }
    })();
  }, []);

  // 2) Save whenever todoList changes (debounced a little)
  useEffect(() => {
    (async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todoList))
      } catch(e) {
        console.warn('Failed to save todos', e)
      }
    })()
  }, [todoList]);


  function addTodo() {
    const title = inputValue.trim();
    if (!title) return;
    setTodoList(prev => [{ title, id: String(uuid.v4()) }, ...prev]);
    setInputValue('');
  }

  function deleteTodo(id: string) {
    const newTodoList: TodoItem[] = todoList.filter((item) => item.id !== id);
    setTodoList(newTodoList);
  }

  return (
    <SafeAreaProvider>
      <Text style={styles.heading}>My ToDo App</Text>
      <Image
        source={{
          uri: 'https://reactnative.dev/docs/assets/p_cat2.png',
        }}
        style={styles.image}
      />
      <TextInput
        placeholder='Type something'
        onChangeText={newValue => setInputValue(newValue)}
        defaultValue={inputValue}
        value={inputValue}
        style={styles.input}
      />
      <Pressable
        style={styles.addButton}
        onPress={addTodo}
      >
        <Text style={styles.buttonText}>Add Todo</Text>
      </Pressable>
      <FlatList
        data={todoList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.todoItem}>
            <Text style={styles.todoText}>{item.title}</Text>
            <Pressable
              style={styles.deleteButton}
              onPress={() => { deleteTodo(item.id) }}
            >
              <Text>❌</Text>
            </Pressable>
          </View>
        )}
      />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  heading: {
    marginTop: 40,
    marginHorizontal: "auto",
    color: "white",
    fontSize: 30,
  },
  image: {
    width: 200,
    height: 200,
    marginHorizontal: "auto",
    marginTop: 20,
  },
  input: {
    height: 40,
    padding: 5,
    borderBottomWidth: 1,
    color: 'white',
    borderColor: 'white',
    marginHorizontal: 10,
    marginBottom: 10,
  },
  addButton: {
    marginHorizontal: 10,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: 'white',
  },
  buttonText: {
    color: "white",
  },
  todoItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 8,
    borderWidth: 1,
    borderColor: 'white',
    marginTop: 4,
  },
  todoText: {
    color: 'white',
    paddingLeft: 10,
  },
  deleteButton: {
    width: 30,
    height: 30,
    justifyContent: "center",
    alignItems: "center",
  }
})

export default App;
