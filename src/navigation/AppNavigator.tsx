import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoginScreen from '../screens/LoginScreen';
import UserListScreen from '../screens/UserListScreen';
import UserDetailScreen from '../screens/UserDetailScreen';
import TodoListScreen from '../screens/TodoListScreen';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// 定义路由参数类型
export type RootStackParamList = {
  Login: undefined;
  Home: { username: string };
  UserDetail: { userId: string };
  TodoList: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function HomeTabs() {
  const Tab = createBottomTabNavigator();
  return (
    <Tab.Navigator>
      <Tab.Screen name="UserList" options={{ headerShown: false }} component={UserListScreen} />
      <Tab.Screen name="TodoList" options={{ headerShown: false }} component={TodoListScreen} />
    </Tab.Navigator>
  )
}

export default function AppNavigator() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  // 初始化：检查本地是否有登录状态
  useEffect(() => {
    const checkLoginStatus = async () => {
      const token = await AsyncStorage.getItem('userToken');
      setIsLoggedIn(!!token); // 有 token 则视为已登录
      setLoading(false);
    };
    checkLoginStatus();
  }, []);

  if (loading) return null; // 加载中不渲染

  return (
    <Stack.Navigator initialRouteName={isLoggedIn ? 'Home' : 'Login'}>
      <Stack.Screen 
        name="Login" 
        component={LoginScreen} 
        options={{ title: '用户登录' }}
      />
      <Stack.Screen 
        name="Home" 
        component={HomeTabs} 
        options={({ route }) => ({ 
          title: `用户列表 - ${route.params?.username}`,
          headerStyle: {
            backgroundColor: 'lightblue',
          },
          headerShown: false,
          headerTintColor: 'white',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        })}
      />
      <Stack.Screen 
        name="UserDetail" 
        component={UserDetailScreen} 
        options={{ title: '用户详情'}}
      />
      <Stack.Screen 
        name="TodoList" 
        component={TodoListScreen} 
        options={{ title: '待办事项', headerShown: false }}
      />
    </Stack.Navigator>
  );
}