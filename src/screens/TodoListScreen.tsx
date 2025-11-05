import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { saveTodos, getTodos } from '../utils/todoStorage';

import {useFocusEffect} from '@react-navigation/native';

// Todo 项的类型定义
export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

export default function TodoListScreen() {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(true);

  // 使用 useFocusEffect 监听屏幕焦点变化
  // 必须使用 useCallback 包裹，避免每次渲染时重新创建回调
  useFocusEffect(
    useCallback(() => {
      console.log('TodoListScreen 获得焦点');
      // 可以在这里执行需要在获得焦点时运行的操作
      // 例如：重新加载数据、刷新状态等
      
      return () => {
        console.log('TodoListScreen 失去焦点');
        // 可以在这里执行清理操作
      };
    }, []) // 依赖项数组：如果回调中使用了外部变量，需要添加到这里
  );

  // 组件挂载时加载数据
  useEffect(() => {
    loadTodos();
  }, []);

  // 从本地存储加载待办事项
  const loadTodos = async () => {
    try {
      const savedTodos = await getTodos();
      setTodos(savedTodos);
    } catch (error) {
      console.error('加载待办事项失败：', error);
    } finally {
      setLoading(false);
    }
  };

  // 保存待办事项到本地存储
  const saveToStorage = async (newTodos: TodoItem[]) => {
    try {
      await saveTodos(newTodos);
    } catch (error) {
      console.error('保存待办事项失败：', error);
      Alert.alert('错误', '保存失败，请重试');
    }
  };

  // 添加待办事项
  const handleAddTodo = () => {
    if (!inputText.trim()) {
      Alert.alert('提示', '请输入待办事项内容');
      return;
    }

    const newTodo: TodoItem = {
      id: Date.now().toString(),
      text: inputText.trim(),
      completed: false,
      createdAt: Date.now(),
    };

    const newTodos = [newTodo, ...todos];
    setTodos(newTodos);
    setInputText('');
    saveToStorage(newTodos);
  };

  // 切换完成状态
  const handleToggleComplete = (id: string) => {
    const newTodos = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(newTodos);
    saveToStorage(newTodos);
  };

  // 删除待办事项（长按）
  const handleDeleteTodo = (id: string, text: string) => {
    Alert.alert(
      '确认删除',
      `确定要删除"${text}"吗？`,
      [
        { text: '取消', style: 'cancel' },
        {
          text: '删除',
          style: 'destructive',
          onPress: () => {
            const newTodos = todos.filter(todo => todo.id !== id);
            setTodos(newTodos);
            saveToStorage(newTodos);
          },
        },
      ]
    );
  };

  // 计算统计数据
  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;
  const pendingCount = totalCount - completedCount;

  // 渲染待办事项
  const renderTodoItem = ({ item }: { item: TodoItem }) => (
    <TouchableOpacity
      style={styles.todoItem}
      onPress={() => handleToggleComplete(item.id)}
      onLongPress={() => handleDeleteTodo(item.id, item.text)}
      activeOpacity={0.7}
    >
      <View style={styles.checkboxContainer}>
        <View style={[styles.checkbox, item.completed && styles.checkboxChecked]}>
          {item.completed && <Text style={styles.checkmark}>✓</Text>}
        </View>
      </View>
      
      <Text style={[styles.todoText, item.completed && styles.todoTextCompleted]}>
        {item.text}
      </Text>
    </TouchableOpacity>
  );

  // 空状态
  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>📝</Text>
      <Text style={styles.emptyText}>暂无待办事项</Text>
      <Text style={styles.emptyHint}>添加你的第一个待办事项吧！</Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>加载中...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* 统计区域 */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{totalCount}</Text>
          <Text style={styles.statLabel}>总计</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, styles.pendingNumber]}>{pendingCount}</Text>
          <Text style={styles.statLabel}>待完成</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, styles.completedNumber]}>{completedCount}</Text>
          <Text style={styles.statLabel}>已完成</Text>
        </View>
      </View>

      {/* 输入区域 */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="输入待办事项..."
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={handleAddTodo}
          returnKeyType="done"
        />
        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddTodo}
          activeOpacity={0.8}
        >
          <Text style={styles.addButtonText}>添加</Text>
        </TouchableOpacity>
      </View>

      {/* 待办列表 */}
      <FlatList
        data={todos}
        renderItem={renderTodoItem}
        keyExtractor={item => item.id}
        style={styles.list}
        contentContainerStyle={todos.length === 0 ? styles.emptyList : undefined}
        ListEmptyComponent={renderEmptyState}
        showsVerticalScrollIndicator={false}
      />

      {/* 提示文本 */}
      {todos.length > 0 && (
        <Text style={styles.hintText}>💡 长按可删除待办事项</Text>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  pendingNumber: {
    color: '#FF9800',
  },
  completedNumber: {
    color: '#4CAF50',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  input: {
    flex: 1,
    height: 48,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    marginRight: 12,
  },
  addButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 24,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  list: {
    flex: 1,
  },
  emptyList: {
    flex: 1,
  },
  todoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  checkboxContainer: {
    marginRight: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#2196F3',
    borderColor: '#2196F3',
  },
  checkmark: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  todoText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  todoTextCompleted: {
    color: '#999',
    textDecorationLine: 'line-through',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 100,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 8,
  },
  emptyHint: {
    fontSize: 14,
    color: '#999',
  },
  hintText: {
    textAlign: 'center',
    color: '#999',
    fontSize: 12,
    paddingVertical: 12,
  },
});

