import AsyncStorage from '@react-native-async-storage/async-storage';

// 存储 token
export const setToken = async (token: string) => {
  try {
    await AsyncStorage.setItem('userToken', token);
  } catch (error) {
    console.error('存储 token 失败：', error);
  }
};

// 获取 token
export const getToken = async () => {
  try {
    return await AsyncStorage.getItem('userToken');
  } catch (error) {
    console.error('获取 token 失败：', error);
    return null;
  }
};

// 删除 token（退出登录）
export const removeToken = async () => {
  try {
    await AsyncStorage.removeItem('userToken');
  } catch (error) {
    console.error('删除 token 失败：', error);
  }
};