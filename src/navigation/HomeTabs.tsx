import React from 'react';
import UserListScreen from '../screens/UserListScreen';
import TodoListScreen from '../screens/TodoListScreen';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

// 将图标组件提取到外部，避免在渲染时创建新组件
const UserListIcon = ({ focused, color, size }: { focused: boolean; color: string; size: number }) => (
  <Icon 
    name={focused ? 'people' : 'people-outline'} 
    size={size} 
    color={color} 
  />
);

const TodoListIcon = ({ focused, color, size }: { focused: boolean; color: string; size: number }) => (
  <Icon 
    name={focused ? 'checkmark-done-circle' : 'checkmark-done-circle-outline'} 
    size={size} 
    color={color} 
  />
);

// Tab 配置：集中管理每个 Tab 的配置
const TAB_CONFIGS = {
  UserList: {
    title: '用户列表',
    component: UserListScreen,
    icon: UserListIcon,
  },
  TodoList: {
    title: '待办事项',
    component: TodoListScreen,
    icon: TodoListIcon,
  },
} as const;
  
export default function HomeTabs() {
  const Tab = createBottomTabNavigator();

  return (
    <Tab.Navigator
      initialRouteName="UserList"
      screenOptions={{
        tabBarActiveTintColor: '#2196F3',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0',
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
        },
      }}
      // 监听 Tab 切换，自动更新父级导航器的标题
      screenListeners={({ navigation }) => ({
        state: (e) => {
          const state = e.data.state;
          const currentRoute = state.routes[state.index];
          
          // 从配置对象中获取对应的 title
          const config = TAB_CONFIGS[currentRoute.name as keyof typeof TAB_CONFIGS];
          const title = config?.title || currentRoute.name;
          
          // 更新父级导航器的标题
          navigation.getParent()?.setOptions({ title });
        },
      })}
    >
      {/* 使用配置对象渲染 Tab */}
      {Object.entries(TAB_CONFIGS).map(([name, config]) => (
        <Tab.Screen  
          key={name}
          name={name} 
          component={config.component}
          options={{
            title: config.title,
            headerShown: false,
            tabBarIcon: config.icon,
          }}
        />
      ))}
    </Tab.Navigator>
  );
}