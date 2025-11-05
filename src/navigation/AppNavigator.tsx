import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoginScreen from '../screens/LoginScreen';
import UserDetailScreen from '../screens/UserDetailScreen';
import TodoListScreen from '../screens/TodoListScreen';

import { AppStack } from './Index';
import HomeTabs from './HomeTabs';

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

  const isLoggedInStack = () => {
    if(isLoggedIn) {
      return <AppStack.Group>
        <AppStack.Screen 
          name="Home" 
          component={HomeTabs} 
          options={({  }) => ({ 
            title: `用户列表`,
            headerStyle: {
              backgroundColor: 'white',
              
            },
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          })}
        />
        <AppStack.Screen 
          name="UserDetail" 
          component={UserDetailScreen} 
          options={{ title: '用户详情'}}
        />
        <AppStack.Screen 
          name="TodoList" 
          component={TodoListScreen} 
          options={{ title: '待办事项', headerShown: false }}
        />
      </AppStack.Group>
    }
    return null
  };

  const noLoggedInStack = () => {
    return <AppStack.Group>
      <AppStack.Screen 
        name="Login" 
        component={LoginScreen} 
        options={{ title: '用户登录' }}
      />
    </AppStack.Group>
  };

  return <AppStack.Navigator initialRouteName={isLoggedIn ? 'Home' : 'Login'}>
    {isLoggedInStack()}
    {noLoggedInStack()}
  </AppStack.Navigator>;
}