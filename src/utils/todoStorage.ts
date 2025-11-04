import AsyncStorage from '@react-native-async-storage/async-storage';
import { TodoItem } from '../screens/TodoListScreen';

const TODO_STORAGE_KEY = 'todos';

/**
 * 保存待办事项到本地存储
 */
export const saveTodos = async (todos: TodoItem[]): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(todos);
    await AsyncStorage.setItem(TODO_STORAGE_KEY, jsonValue);
  } catch (error) {
    console.error('保存待办事项失败：', error);
    throw error;
  }
};

/**
 * 从本地存储获取待办事项
 */
export const getTodos = async (): Promise<TodoItem[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(TODO_STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('读取待办事项失败：', error);
    return [];
  }
};

/**
 * 清空所有待办事项
 */
export const clearTodos = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(TODO_STORAGE_KEY);
  } catch (error) {
    console.error('清空待办事项失败：', error);
    throw error;
  }
};

