import React from 'react';
import LoginScreen from '../screens/LoginScreen';
import SplashScreen from '../screens/SplashScreen';
import UserDetailScreen from '../screens/UserDetailScreen';
import TodoListScreen from '../screens/TodoListScreen';
import { useAuth } from '../contexts/AuthContext';

import { AppStack } from './Index';
import HomeTabs from './HomeTabs';

export default function AppNavigator() {
  const { state } = useAuth();

  return (
    <AppStack.Navigator>
      {state.isLoading ? (
        // 正在检查 token，显示加载屏幕
        <AppStack.Screen 
          name="Splash" 
          component={SplashScreen}
          options={{ headerShown: false }}
        />
      ) : state.userToken == null ? (
        // 未登录，显示登录屏幕
        <AppStack.Group>
          <AppStack.Screen 
            name="Login" 
            component={LoginScreen} 
            options={{
              title: '用户登录',
              headerShown: true,
              // 退出登录时使用 pop 动画
              animationTypeForReplace: state.isSignout ? 'pop' : 'push',
            }}
          />
        </AppStack.Group>
      ) : (
        // 已登录，显示应用主界面
        <AppStack.Group>
          <AppStack.Screen 
            name="Home" 
            component={HomeTabs} 
            options={() => ({ 
              title: '首页',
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
            options={{ title: '用户详情' }}
          />
          <AppStack.Screen 
            name="TodoList" 
            component={TodoListScreen} 
            options={{ title: '待办事项', headerShown: false }}
          />
        </AppStack.Group>
      )}
    </AppStack.Navigator>
  );
}