import { createNativeStackNavigator } from '@react-navigation/native-stack';
// 定义路由参数类型
export type RootStackParamList = {
    Splash: undefined;
    Login: undefined;
    Home: { username: string };
    UserDetail: { userId: string };
    TodoList: undefined;
    UserList: undefined;
  };
  
  export const AppStack = createNativeStackNavigator<RootStackParamList>();