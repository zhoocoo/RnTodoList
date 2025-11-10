# React Hooks 深度学习：useContext 从基础到面试
## 一、useContext 核心原理与基础使用
### 1. 什么是 useContext？
`useContext` 是 React 提供的用于**便捷访问 Context 数据**的 Hooks，替代了类组件中的 `static contextType` 或函数组件中的 `Context.Consumer` 嵌套写法，让跨组件数据传递更简洁、代码更易维护。

### 2. 核心背景：为什么需要 Context + useContext？
React 中组件通信的常见方式：
- 父子组件：通过 props 传递；
- 跨层级/全局组件：若用 props 层层传递（“prop drilling”），会导致代码冗余、维护困难。

Context 的核心作用是**创建一个“全局数据容器”**，让组件树中任意层级的组件都能访问其中的数据，而 `useContext` 则是 Hooks 时代访问该容器数据的最优方式。

### 3. 核心语法（三步曲）
#### 步骤 1：创建 Context（可选默认值）
```jsx
const MyContext = React.createContext(默认值);
```
- 默认值仅在“组件未被 `MyContext.Provider` 包裹”时生效；
- 若组件被 `Provider` 包裹，默认值会被 `Provider` 的 `value` 覆盖。

#### 步骤 2：用 Provider 提供数据（顶层组件）
```jsx
<MyContext.Provider value={需要共享的数据/方法}>
  {/* 子组件树（任意层级都能访问 value） */}
  <ChildComponent />
</MyContext.Provider>
```
- `Provider` 可以嵌套，内层 `Provider` 会覆盖外层；
- `value` 变化时，所有使用 `useContext(MyContext)` 的组件都会重新渲染。

#### 步骤 3：用 useContext 消费数据（任意子组件）
```jsx
const contextValue = useContext(MyContext);
```
- 直接获取 `Provider` 提供的 `value`，无需嵌套 `Consumer`；
- 组件会自动订阅 Context 变化，数据更新时自动重渲染。

### 4. 基础 Demo：全局主题切换
```jsx
import React, { useState, useContext, createContext } from 'react';

// 步骤 1：创建 Context（默认值为浅色主题）
const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
});

// 步骤 2：创建 Provider 组件（封装数据和修改方法）
const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');

  // 切换主题的方法（会共享给所有子组件）
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // 提供给子组件的数据和方法
  const contextValue = { theme, toggleTheme };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

// 步骤 3：消费组件（任意层级都能访问）
const Navbar = () => {
  // 直接用 useContext 获取数据
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <div style={{ background: theme === 'light' ? '#fff' : '#333', color: theme === 'light' ? '#333' : '#fff', padding: '10px' }}>
      <h2>Navbar（{theme} 主题）</h2>
      <button onClick={toggleTheme}>切换主题</button>
    </div>
  );
};

const Content = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <div style={{ background: theme === 'light' ? '#f5f5f5' : '#222', color: theme === 'light' ? '#333' : '#fff', padding: '20px', marginTop: '10px' }}>
      <p>Content 组件（继承全局主题）</p>
    </div>
  );
};

// 根组件（包裹 Provider）
const App = () => {
  return (
    <ThemeProvider>
      <Navbar />
      <Content />
    </ThemeProvider>
  );
};

export default App;
```
**运行效果**：
- 点击“切换主题”按钮，`Navbar` 和 `Content` 组件会同时响应主题变化；
- 无需通过 props 传递 `theme` 和 `toggleTheme`，跨组件直接访问。

## 二、useContext 关键细节与最佳实践
### 1. 避免不必要的重渲染
#### 问题：Context 整体更新导致所有消费者重渲染
当 `Provider` 的 `value` 是一个对象时，若父组件重渲染，会创建新的对象，导致所有使用 `useContext` 的组件也跟着重渲染（即使对象内的属性未变化）。

#### 优化方案：
- **用 useMemo 缓存 value 对象**（仅依赖项变化时才更新）：
```jsx
const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  }, []);

  // 缓存 value 对象，仅 theme 变化时才更新
  const contextValue = useMemo(() => ({
    theme,
    toggleTheme
  }), [theme, toggleTheme]); // 依赖项：theme 和 toggleTheme（useCallback 缓存的函数）

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};
```
- **拆分 Context**：将不常变化的数据和频繁变化的数据拆分到不同 Context，避免“牵一发而动全身”：
```jsx
// 静态数据 Context（不常变化）
const UserContext = createContext({ name: '张三', id: 1 });
// 动态数据 Context（频繁变化）
const ThemeContext = createContext({ theme: 'light', toggleTheme: () => {} });
```

### 2. 正确使用默认值
- 默认值的生效条件：组件**未被对应 Context 的 Provider 包裹**时才会使用；
- 若组件被 Provider 包裹，即使 Provider 的 `value` 为 `undefined`，也不会使用默认值；
- 场景：开发组件库时，为组件提供默认配置（如默认主题、默认尺寸）。

### 3. 不要过度使用 Context
Context 适合存储**全局共享数据**（如用户信息、主题、权限），不适合存储**局部组件状态**或**仅父子组件通信的数据**：
- 过度使用会导致组件耦合度升高，数据流向不清晰；
- 局部状态优先用 `useState`，父子组件通信优先用 props。

### 4. 嵌套 Context 的使用
多个 Context 可以嵌套使用，互不影响：
```jsx
// 父组件
const App = () => {
  return (
    <UserContext.Provider value={userData}>
      <ThemeContext.Provider value={themeData}>
        <Navbar />
        <Content />
      </ThemeContext.Provider>
    </UserContext.Provider>
  );
};

// 子组件同时访问多个 Context
const Navbar = () => {
  const user = useContext(UserContext);
  const theme = useContext(ThemeContext);
  return (
    <div>
      <p>用户名：{user.name}</p>
      <p>主题：{theme.theme}</p>
    </div>
  );
};
```

### 5. 与 useReducer 配合实现复杂状态管理
当 Context 中的数据逻辑复杂（多状态、多修改方法）时，可结合 `useReducer` 管理状态，让代码更清晰：
```jsx
import React, { useContext, createContext, useReducer } from 'react';

// 1. 创建 Context
const CounterContext = createContext();

// 2. 定义 reducer
const counterReducer = (state, action) => {
  switch (action.type) {
    case 'INCREMENT':
      return { ...state, count: state.count + 1 };
    case 'DECREMENT':
      return { ...state, count: state.count - 1 };
    case 'RESET':
      return { ...state, count: 0 };
    default:
      return state;
  }
};

// 3. 创建 Provider
const CounterProvider = ({ children }) => {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });
  // 缓存 value，避免不必要重渲染
  const contextValue = useMemo(() => ({ state, dispatch }), [state]);
  return (
    <CounterContext.Provider value={contextValue}>
      {children}
    </CounterContext.Provider>
  );
};

// 4. 消费组件
const Counter = () => {
  const { state, dispatch } = useContext(CounterContext);
  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+1</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-1</button>
      <button onClick={() => dispatch({ type: 'RESET' })}>重置</button>
    </div>
  );
};

// 根组件
const App = () => {
  return (
    <CounterProvider>
      <Counter />
    </CounterProvider>
  );
};
```

## 三、经典面试题
### 1. 说说 useContext 的作用和使用流程？
**参考答案**：
- 作用：简化 Context 数据的访问方式，避免 `Context.Consumer` 的嵌套写法，让跨层级组件更便捷地共享数据；
- 使用流程：
  1. 用 `React.createContext(默认值)` 创建 Context 对象；
  2. 用 `Context.Provider` 组件包裹根组件，通过 `value` 属性提供共享数据/方法；
  3. 在任意子组件中用 `useContext(Context)` 直接获取共享数据，组件会自动订阅 Context 变化。

### 2. useContext 会导致组件不必要的重渲染吗？如何优化？
**参考答案**：
- 会。当 `Provider` 的 `value` 是对象/数组时，父组件重渲染会创建新的 `value` 引用，即使数据未变化，所有使用 `useContext` 的子组件都会重渲染；
- 优化方案：
  1. 用 `useMemo` 缓存 `value` 对象，仅当依赖项变化时才更新 `value` 引用；
  2. 拆分 Context：将频繁变化和不常变化的数据拆分到不同 Context，避免无关组件重渲染；
  3. 用 `useCallback` 缓存 Context 中的方法，避免方法引用频繁变化。

### 3. Context 的默认值什么时候生效？
**参考答案**：
- Context 的默认值仅在“组件未被对应 Context 的 `Provider` 包裹”时生效；
- 若组件被 `Provider` 包裹，即使 `Provider` 的 `value` 为 `undefined`，也不会使用默认值；
- 示例：
```jsx
const ThemeContext = createContext('light');

// 未被 Provider 包裹，使用默认值 'light'
const UnwrappedComponent = () => {
  const theme = useContext(ThemeContext);
  console.log(theme); // 输出 'light'
  return null;
};

// 被 Provider 包裹，使用 Provider 的 value（即使为 undefined）
const WrappedComponent = () => {
  const theme = useContext(ThemeContext);
  console.log(theme); // 输出 undefined
  return null;
};

const App = () => {
  return (
    <ThemeContext.Provider value={undefined}>
      <WrappedComponent />
    </ThemeContext.Provider>
  );
};
```

### 4. useContext 和 Redux 的区别？什么时候用 Context，什么时候用 Redux？
**参考答案**：
| 特性                | useContext + useReducer       | Redux                        |
|---------------------|--------------------------------|------------------------------|
| 核心定位            | React 内置 API，轻量级状态管理 | 独立库，重量级状态管理       |
| 适用场景            | 中小型应用、全局共享数据少     | 大型应用、全局状态复杂（多模块、多异步） |
| 功能支持            | 仅基础状态管理（同步为主）     | 中间件（异步、日志）、DevTools、状态持久化等 |
| 性能优化            | 需手动用 useMemo/useCallback 优化 | 内置性能优化（如 combineReducers 拆分状态） |
| 学习成本            | 低（React 原生 API）           | 高（需学习 action、reducer、middleware 等） |

- 选择建议：
  1. 中小型应用、全局状态简单（如主题、用户信息）：用 `useContext + useReducer`（无需额外引入库）；
  2. 大型应用、全局状态复杂（多模块、多异步请求、需要状态回溯）：用 Redux（生态完善，工具链强大）。

### 5. 以下代码中，Child 组件会打印什么？为什么？
```jsx
import React, { useContext, createContext, useState } from 'react';

const MyContext = createContext('默认值');

const Parent = () => {
  const [value, setValue] = useState('父组件值');
  return (
    <MyContext.Provider value={value}>
      <Child />
    </MyContext.Provider>
  );
};

const Child = () => {
  const contextValue = useContext(MyContext);
  console.log(contextValue);
  return null;
};

const App = () => <Parent />;
```
**参考答案**：
- 打印 `父组件值`；
- 原因：Child 组件被 `MyContext.Provider` 包裹，`useContext` 会优先获取 `Provider` 的 `value`（即 `父组件值`），而非 Context 的默认值；
- 若移除 `Parent` 中的 `MyContext.Provider`，则会打印默认值 `默认值`。

### 6. useContext 能替代 props 吗？为什么？
**参考答案**：
- 不能；
- 原因：
  1. 适用场景不同：props 适合父子组件间的局部通信，Context 适合跨层级/全局通信；
  2. 数据流向：props 是显式传递，数据流向清晰，便于调试；Context 是隐式传递，过度使用会导致组件耦合度升高，难以追踪数据来源；
  3. 性能影响：Context 变化会导致所有消费者重渲染，而 props 仅影响直接关联的组件。

## 四、进阶 Demo：全局用户状态管理
```jsx
import React, { useContext, createContext, useMemo, useState, useCallback } from 'react';

// 1. 创建用户 Context
const UserContext = createContext({
  user: null,
  login: () => {},
  logout: () => {},
  isLogin: false,
});

// 2. 创建 Provider 组件
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null); // 存储用户信息

  // 登录方法（缓存函数，避免引用变化）
  const login = useCallback((userInfo) => {
    setUser(userInfo); // 模拟登录：存储用户信息
  }, []);

  // 退出方法（缓存函数）
  const logout = useCallback(() => {
    setUser(null); // 模拟退出：清空用户信息
  }, []);

  // 缓存 Context value，仅 user 变化时更新
  const contextValue = useMemo(() => ({
    user,
    login,
    logout,
    isLogin: !!user, // 派生状态：是否登录
  }), [user, login, logout]);

  return (
    <UserContext.Provider value={contextValue}>
      {children}
    </UserContext.Provider>
  );
};

// 3. 自定义 Hook（简化使用，避免重复写 useContext）
export const useUser = () => useContext(UserContext);

// 4. 消费组件
const LoginButton = () => {
  const { login, isLogin } = useUser();
  if (isLogin) return null;
  return (
    <button onClick={() => login({ id: 1, name: '李四', role: 'admin' })}>
      登录
    </button>
  );
};

const LogoutButton = () => {
  const { logout, isLogin } = useUser();
  if (!isLogin) return null;
  return <button onClick={logout}>退出</button>;
};

const UserInfo = () => {
  const { user, isLogin } = useUser();
  if (!isLogin) return <p>请登录</p>;
  return <p>当前用户：{user.name}（角色：{user.role}）</p>;
};

// 根组件
const App = () => {
  return (
    <UserProvider>
      <div>
        <h2>用户中心</h2>
        <UserInfo />
        <LoginButton />
        <LogoutButton />
      </div>
    </UserProvider>
  );
};

export default App;
```
**进阶点**：
- 自定义 `useUser` Hook，封装 `useContext(UserContext)`，简化组件中的使用；
- 派生状态 `isLogin`：通过 `!!user` 计算，避免组件中重复写判断逻辑；
- 用 `useCallback` 缓存 `login`/`logout` 方法，`useMemo` 缓存 `value`，避免不必要重渲染。

## 五、总结
1. **核心价值**：`useContext` 解决了“跨层级组件数据共享”的问题，替代了繁琐的 `Context.Consumer` 嵌套，让代码更简洁；
2. **使用原则**：
   - 仅用于全局/跨层级共享数据（如用户信息、主题），不滥用；
   - 配合 `useMemo`/`useCallback` 优化性能，避免不必要重渲染；
   - 复杂状态（多修改方法、多状态）结合 `useReducer` 使用，提升代码可维护性；
3. **避坑关键**：
   - 注意默认值的生效条件，避免误解；
   - 避免将 `value` 设为匿名对象/数组，否则会导致频繁重渲染；
   - 不替代 props 用于局部组件通信。

掌握 `useContext` 后，可结合 `useReducer` 实现轻量级全局状态管理，满足中小型应用的需求；若应用规模较大，可进一步学习 Redux 等专业状态管理库。