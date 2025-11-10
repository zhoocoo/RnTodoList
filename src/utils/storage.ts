import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { UserInfo } from '../contexts/AuthContext';

// ============== Token 相关（使用 SecureStore 加密存储）==============

// 存储 token（使用加密存储）
export const setToken = async (token: string): Promise<void> => {
  try {
    await SecureStore.setItemAsync('userToken', token);
  } catch (error) {
    console.error('存储 token 失败：', error);
    throw error;
  }
};

// 获取 token（从加密存储中读取）
export const getToken = async (): Promise<string | null> => {
  try {
    return await SecureStore.getItemAsync('userToken');
  } catch (error) {
    console.error('获取 token 失败：', error);
    return null;
  }
};

// 删除 token（从加密存储中删除）
export const removeToken = async (): Promise<void> => {
  try {
    await SecureStore.deleteItemAsync('userToken');
  } catch (error) {
    console.error('删除 token 失败：', error);
    throw error;
  }
};

// ============== 用户信息相关 ==============

// 存储用户信息
export const setUserInfo = async (userInfo: UserInfo): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(userInfo);
    await AsyncStorage.setItem('userInfo', jsonValue);
  } catch (error) {
    console.error('存储用户信息失败：', error);
    throw error;
  }
};

// 获取用户信息
export const getUserInfo = async (): Promise<UserInfo | null> => {
  try {
    const jsonValue = await AsyncStorage.getItem('userInfo');
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error('获取用户信息失败：', error);
    return null;
  }
};

// 删除用户信息
export const removeUserInfo = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem('userInfo');
  } catch (error) {
    console.error('删除用户信息失败：', error);
    throw error;
  }
};

// ============== 清除所有数据 ==============

// 清除所有认证相关数据
export const clearAllAuthData = async (): Promise<void> => {
  try {
    await Promise.all([
      removeToken(),
      removeUserInfo(),
    ]);
  } catch (error) {
    console.error('清除认证数据失败：', error);
    throw error;
  }
};