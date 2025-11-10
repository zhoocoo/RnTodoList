import React, { createContext, useContext, useReducer, useEffect, useMemo, ReactNode } from 'react';
import { getToken, setToken, removeToken, getUserInfo, setUserInfo, removeUserInfo } from '../utils/storage';

// 认证状态类型
interface AuthState {
  isLoading: boolean;      // 是否正在加载（检查 token）
  isSignout: boolean;      // 是否是退出登录操作
  userToken: string | null; // 用户 token
  userInfo: UserInfo | null; // 用户信息
}

// 用户信息类型
export interface UserInfo {
  username: string;
  userId?: string;
  email?: string;
  [key: string]: any; // 允许其他额外字段
}

// 认证操作类型
type AuthAction =
  | { type: 'RESTORE_TOKEN'; token: string | null; userInfo: UserInfo | null }
  | { type: 'SIGN_IN'; token: string; userInfo: UserInfo }
  | { type: 'SIGN_OUT' };

// 认证上下文接口
interface AuthContextType {
  state: AuthState;
  signIn: (username: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  signUp: (data: any) => Promise<void>;
}

// Reducer 函数
function authReducer(prevState: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'RESTORE_TOKEN':
      return {
        ...prevState,
        userToken: action.token,
        userInfo: action.userInfo,
        isLoading: false,
      };
    case 'SIGN_IN':
      return {
        ...prevState,
        isSignout: false,
        userToken: action.token,
        userInfo: action.userInfo,
      };
    case 'SIGN_OUT':
      return {
        ...prevState,
        isSignout: true,
        userToken: null,
        userInfo: null,
      };
    default:
      return prevState;
  }
}

// 创建 Context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider 组件
interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, dispatch] = useReducer(authReducer, {
    isLoading: true,
    isSignout: false,
    userToken: null,
    userInfo: null,
  });

  // 应用启动时恢复 token 和用户信息
  useEffect(() => {
    const bootstrapAsync = async () => {
      let userToken: string | null = null;
      let userInfo: UserInfo | null = null;

      try {
        // 从存储中恢复 token 和用户信息
        userToken = await getToken();
        if (userToken) {
          userInfo = await getUserInfo();
        }
        
        // 在生产环境中，这里应该验证 token 是否有效
        // 例如：调用后端 API 验证 token
        // const isValid = await validateToken(userToken);
        // if (!isValid) {
        //   userToken = null;
        //   userInfo = null;
        //   await removeToken();
        //   await removeUserInfo();
        // }
      } catch (error) {
        console.error('恢复认证信息失败:', error);
      }

      // 恢复完成，更新状态
      dispatch({ type: 'RESTORE_TOKEN', token: userToken, userInfo });
    };

    bootstrapAsync();
  }, []);

  // 认证操作方法
  const authContext = useMemo(
    () => ({
      state,
      
      // 登录
      signIn: async (username: string, password: string) => {
        try {
          // 这里应该调用实际的登录 API
          // 为了演示，使用 mock 数据
          const response = await mockLoginAPI(username, password);
          
          const { token, userInfo } = response;

          // 保存 token 和用户信息到本地存储
          await setToken(token);
          await setUserInfo(userInfo);

          // 更新状态
          dispatch({ type: 'SIGN_IN', token, userInfo });
        } catch (error) {
          console.error('登录失败:', error);
          throw error;
        }
      },

      // 退出登录
      signOut: async () => {
        try {
          // 在生产环境中，这里应该调用后端 API 使 token 失效
          // await logoutAPI();

          // 清除本地存储的 token 和用户信息
          await removeToken();
          await removeUserInfo();

          // 更新状态
          dispatch({ type: 'SIGN_OUT' });
        } catch (error) {
          console.error('退出登录失败:', error);
          throw error;
        }
      },

      // 注册
      signUp: async (data: any) => {
        try {
          // 这里应该调用实际的注册 API
          // 为了演示，使用 mock 数据
          const response = await mockSignUpAPI(data);
          
          const { token, userInfo } = response;

          // 保存 token 和用户信息到本地存储
          await setToken(token);
          await setUserInfo(userInfo);

          // 更新状态
          dispatch({ type: 'SIGN_IN', token, userInfo });
        } catch (error) {
          console.error('注册失败:', error);
          throw error;
        }
      },
    }),
    [state]
  );

  return <AuthContext.Provider value={authContext}>{children}</AuthContext.Provider>;
}

// Hook: 使用认证上下文
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth 必须在 AuthProvider 内部使用');
  }
  return context;
}

// ============== Mock API 函数（仅用于演示）==============
// 在实际项目中，应该替换为真实的 API 调用

async function mockLoginAPI(username: string, password: string) {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 1000));

  // 简单的模拟验证
  if (username && password) {
    return {
      token: `token_${Date.now()}_${username}`,
      userInfo: {
        username,
        userId: `user_${Date.now()}`,
        email: `${username}@example.com`,
      },
    };
  } else {
    throw new Error('用户名或密码错误');
  }
}

async function mockSignUpAPI(data: any) {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 1000));

  const { username, password, email } = data;

  if (username && password) {
    return {
      token: `token_${Date.now()}_${username}`,
      userInfo: {
        username,
        userId: `user_${Date.now()}`,
        email: email || `${username}@example.com`,
      },
    };
  } else {
    throw new Error('注册失败');
  }
}

