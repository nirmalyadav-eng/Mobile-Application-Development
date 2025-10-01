// App.js
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Platform
} from "react-native";

export default function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Add new task
  const addTask = () => {
    if (task.trim().length === 0) return;
    setTasks([...tasks, { id: Date.now().toString(), text: task, done: false }]);
    setTask("");
  };

  // Toggle task completion
  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // Task item UI
  const TaskItem = ({ item }) => (
    <View style={styles.task}>
      <TouchableOpacity onPress={() => toggleTask(item.id)} style={{ flex: 1 }}>
        <Text style={[styles.taskText, item.done && styles.done]}>
          {item.text}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.deleteBtn} onPress={() => deleteTask(item.id)}>
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Task Manager</Text>
      <Text style={styles.subtitle}>Add, complete, and delete your tasks easily</Text>

      {/* Input Section */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter a new task..."
          value={task}
          onChangeText={setTask}
          onSubmitEditing={addTask}
        />
        <TouchableOpacity style={styles.addBtn} onPress={addTask}>
          <Text style={styles.addText}>Add</Text>
        </TouchableOpacity>
      </View>

      {/* Task List */}
      {tasks.length === 0 ? (
        <Text style={styles.noTask}>No tasks yet. Add one above!</Text>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <TaskItem item={item} />}
        />
      )}

      <Text style={styles.footer}>
        Built with React Native • Running on {Platform.OS.toUpperCase()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40, backgroundColor: "#f9f9f9" },
  title: { fontSize: 28, fontWeight: "bold", textAlign: "center", marginBottom: 10, color: "#2c3e50" },
  subtitle: { fontSize: 14, textAlign: "center", marginBottom: 20, color: "#555" },
  
  inputRow: { flexDirection: "row", marginBottom: 20 },
  input: { flex: 1, borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, backgroundColor: "white", fontSize: 16 },
  addBtn: { marginLeft: 10, backgroundColor: "#3498db", borderRadius: 8, paddingHorizontal: 20, justifyContent: "center" },
  addText: { color: "white", fontSize: 16, fontWeight: "bold" },

  task: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: "white", padding: 15, marginBottom: 10, borderRadius: 8, borderWidth: 1, borderColor: "#eee" },
  taskText: { fontSize: 16, color: "#2c3e50" },
  done: { textDecorationLine: "line-through", color: "#7f8c8d" },

  deleteBtn: { marginLeft: 10, backgroundColor: "#e74c3c", paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 },
  deleteText: { color: "white", fontWeight: "bold", fontSize: 14 },

  noTask: { textAlign: "center", fontSize: 14, color: "#777", marginTop: 30 },
  footer: { textAlign: "center", marginTop: 30, fontSize: 12, color: "#888" }
});
