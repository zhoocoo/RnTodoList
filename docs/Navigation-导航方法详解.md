# 🧭 React Navigation 导航方法详解

## 📚 核心概念

在 React Navigation 中，有多种导航方法，每种方法都有其特定的使用场景。

---

## 🔍 主要导航方法对比

### 1. `navigate()` - 导航到新页面

```typescript
navigation.navigate('UserDetail', { userId: '1' });
```

**特点：**
- ✅ 将新页面推入导航栈
- ✅ 可以通过返回按钮或手势返回
- ✅ 保留导航历史
- ✅ 可以传递参数

**使用场景：**
- 普通页面跳转
- 需要保留返回路径的场景
- 浏览详情页

**示例：**
```typescript
// UserListScreen.tsx
<TouchableOpacity 
  onPress={() => navigation.navigate('UserDetail', { userId: item.id })}
>
  <Text>{item.name}</Text>
</TouchableOpacity>
```

**导航栈变化：**
```
操作前: [Login, UserList]
navigate('UserDetail')
操作后: [Login, UserList, UserDetail]  ← 可以返回
```

---

### 2. `replace()` - 替换当前页面 ⭐

```typescript
navigation.replace('UserList');
```

**特点：**
- ✅ 用新页面替换当前页面
- ✅ **无法返回到被替换的页面**
- ✅ 不增加导航栈层级
- ✅ 可以传递参数

**使用场景：**
- ✅ 登录成功后跳转（不希望用户返回登录页）
- ✅ 引导页完成后跳转
- ✅ 重置某个页面
- ✅ 防止重复提交

**示例：**
```typescript
// LoginScreen.tsx - 登录成功后
const handleLogin = async () => {
  try {
    const { token } = await login(username, password);
    await setToken(token);
    
    // 使用 replace，用户无法通过返回键回到登录页
    navigation.replace('UserList');
  } catch (error) {
    Alert.alert('登录失败');
  }
};
```

**导航栈变化：**
```
操作前: [Login]
replace('UserList')
操作后: [UserList]  ← 无法返回到 Login
```

---

### 3. `push()` - 强制推入新页面

```typescript
navigation.push('UserDetail', { userId: '1' });
```

**特点：**
- ✅ 总是推入新页面（即使已存在相同页面）
- ✅ 允许同一页面多次进入栈
- ✅ 适合递归导航

**使用场景：**
- 评论的评论（嵌套结构）
- 文件夹层级导航
- 需要多次打开同一类型页面

**示例：**
```typescript
// 查看某个用户的朋友的朋友
navigation.push('UserDetail', { userId: friend.id });
```

**导航栈变化：**
```
操作前: [UserList, UserDetail(id=1)]
push('UserDetail', {userId: 2})
操作后: [UserList, UserDetail(id=1), UserDetail(id=2)]
```

**🆚 对比 navigate:**
```typescript
// navigate 不会重复添加
navigation.navigate('UserDetail', { userId: '1' });
navigation.navigate('UserDetail', { userId: '2' }); // 只更新参数

// push 会重复添加
navigation.push('UserDetail', { userId: '1' });
navigation.push('UserDetail', { userId: '2' }); // 添加新页面
```

---

### 4. `goBack()` - 返回上一页

```typescript
navigation.goBack();
```

**特点：**
- ✅ 返回导航栈的上一页
- ✅ 如果没有上一页则无效
- ✅ 简单直观

**使用场景：**
- 自定义返回按钮
- 操作完成后返回

**示例：**
```typescript
<TouchableOpacity onPress={() => navigation.goBack()}>
  <Text>← 返回</Text>
</TouchableOpacity>
```

---

### 5. `pop()` - 返回指定层数

```typescript
navigation.pop();      // 返回 1 层
navigation.pop(2);     // 返回 2 层
```

**特点：**
- ✅ 可以一次返回多层
- ✅ 只在 Stack Navigator 中可用

**使用场景：**
- 深层导航后快速返回
- 跳过中间页面

**示例：**
```typescript
// 从 UserDetail -> EditProfile -> Confirm 返回到 UserList
navigation.pop(3);
```

---

### 6. `popToTop()` - 返回到栈顶

```typescript
navigation.popToTop();
```

**特点：**
- ✅ 直接返回到栈的第一个页面
- ✅ 清除所有中间页面

**使用场景：**
- 返回首页
- 清空导航历史

**示例：**
```typescript
// 退出登录
const handleLogout = async () => {
  await removeToken();
  navigation.popToTop();
};
```

---

### 7. `reset()` - 重置导航状态

```typescript
navigation.reset({
  index: 0,
  routes: [{ name: 'Login' }],
});
```

**特点：**
- ✅ 完全重置导航栈
- ✅ 可以设置任意初始状态
- ✅ 无法返回到之前的页面

**使用场景：**
- 退出登录（清空所有历史）
- 完成引导后进入主页
- 重置应用状态

**示例：**
```typescript
// 退出登录，重置到登录页
const handleLogout = async () => {
  await removeToken();
  navigation.reset({
    index: 0,
    routes: [{ name: 'Login' }],
  });
};

// 跳过引导页
const completeOnboarding = () => {
  navigation.reset({
    index: 0,
    routes: [
      { name: 'Main' },
    ],
  });
};
```

---

## 🎯 使用场景总结

| 方法 | 使用场景 | 能否返回 |
|------|---------|----------|
| `navigate()` | 普通跳转 | ✅ 可以 |
| `replace()` | 登录后跳转 | ❌ 不可以 |
| `push()` | 递归导航 | ✅ 可以 |
| `goBack()` | 返回上一页 | - |
| `pop(n)` | 返回 n 层 | - |
| `popToTop()` | 返回首页 | - |
| `reset()` | 完全重置 | ❌ 不可以 |

---

## 📖 TypeScript 类型定义

### 正确的类型定义方式：

```typescript
// 1. 定义路由参数类型
export type RootStackParamList = {
  Login: undefined;
  UserList: undefined;
  UserDetail: { userId: string };
  TodoList: undefined;
};

// 2. 为页面定义 Navigation 类型
type LoginScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Login'
>;

// 3. 使用类型
export default function LoginScreen() {
  const navigation = useNavigation<LoginScreenNavigationProp>();
  
  // 现在可以安全地使用导航方法
  navigation.replace('UserList');
  navigation.navigate('TodoList');
}
```

### 使用 Props 传递的方式：

```typescript
type UserListScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'UserList'
>;

export default function UserListScreen({ 
  navigation 
}: { 
  navigation: UserListScreenNavigationProp 
}) {
  // 使用 navigation
}
```

### Route 参数类型：

```typescript
type UserDetailScreenRouteProp = RouteProp<RootStackParamList, 'UserDetail'>;

export default function UserDetailScreen({ 
  route 
}: { 
  route: UserDetailScreenRouteProp 
}) {
  const { userId } = route.params; // TypeScript 知道这里有 userId
}
```

---

## 🔧 常见问题

### Q1: navigate 和 replace 什么时候用？

**使用 navigate：**
```typescript
// ✅ 正常页面跳转（用户可能需要返回）
navigation.navigate('UserDetail', { userId: '1' });
navigation.navigate('Settings');
```

**使用 replace：**
```typescript
// ✅ 登录后（不希望返回登录页）
navigation.replace('UserList');

// ✅ 引导页完成后
navigation.replace('Main');

// ✅ 重置密码成功后
navigation.replace('Login');
```

---

### Q2: 为什么我的导航方法没有类型提示？

**问题代码：**
```typescript
const navigation = useNavigation(); // ❌ 没有类型
navigation.navigate('UserList'); // 没有类型检查
```

**正确代码：**
```typescript
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

const navigation = useNavigation<NavProp>(); // ✅ 有类型
navigation.navigate('UserList'); // ✅ 有类型检查和自动补全
```

---

### Q3: 如何传递和接收参数？

**传递参数：**
```typescript
// navigate
navigation.navigate('UserDetail', { userId: '123', from: 'list' });

// replace
navigation.replace('UserList', { refresh: true });

// push
navigation.push('Comment', { postId: '456' });
```

**接收参数：**
```typescript
// 方式 1：使用 route prop
function UserDetailScreen({ route }) {
  const { userId, from } = route.params;
}

// 方式 2：使用 useRoute hook
import { useRoute } from '@react-navigation/native';

function UserDetailScreen() {
  const route = useRoute();
  const { userId, from } = route.params;
}
```

**TypeScript 类型安全：**
```typescript
type RootStackParamList = {
  UserDetail: { userId: string; from?: string };
};

type UserDetailRouteProp = RouteProp<RootStackParamList, 'UserDetail'>;

function UserDetailScreen({ route }: { route: UserDetailRouteProp }) {
  const { userId, from } = route.params; // ✅ TypeScript 知道类型
}
```

---

### Q4: 如何在登录和退出时正确管理导航？

**登录成功：**
```typescript
const handleLogin = async () => {
  try {
    await login(username, password);
    await setToken(token);
    
    // 方式 1：replace（推荐，无法返回）
    navigation.replace('UserList');
    
    // 方式 2：reset（完全重置栈）
    navigation.reset({
      index: 0,
      routes: [{ name: 'UserList' }],
    });
  } catch (error) {
    Alert.alert('登录失败');
  }
};
```

**退出登录：**
```typescript
const handleLogout = async () => {
  await removeToken();
  
  // 方式 1：reset（推荐，清空所有历史）
  navigation.reset({
    index: 0,
    routes: [{ name: 'Login' }],
  });
  
  // 方式 2：replace
  navigation.replace('Login');
};
```

---

## 🚀 最佳实践

### 1. 合理选择导航方法

```typescript
// ✅ 好的做法
// 登录后使用 replace
navigation.replace('UserList');

// 查看详情使用 navigate
navigation.navigate('UserDetail', { userId });

// 退出登录使用 reset
navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
```

### 2. 始终使用 TypeScript 类型

```typescript
// ✅ 定义完整的路由类型
export type RootStackParamList = {
  Login: undefined;
  UserList: undefined;
  UserDetail: { userId: string };
};

// ✅ 使用类型
const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
```

### 3. 处理导航参数

```typescript
// ✅ 提供默认值
const { userId = 'default', from = 'unknown' } = route.params || {};

// ✅ 验证参数
useEffect(() => {
  if (!userId) {
    navigation.goBack();
    Alert.alert('参数错误');
  }
}, [userId]);
```

### 4. 监听导航事件

```typescript
useEffect(() => {
  // 页面获得焦点
  const unsubscribeFocus = navigation.addListener('focus', () => {
    console.log('页面获得焦点');
    refreshData();
  });

  // 页面失去焦点
  const unsubscribeBlur = navigation.addListener('blur', () => {
    console.log('页面失去焦点');
  });

  return () => {
    unsubscribeFocus();
    unsubscribeBlur();
  };
}, [navigation]);
```

---

## 📚 延伸阅读

- [React Navigation 官方文档](https://reactnavigation.org/)
- [Navigation Actions](https://reactnavigation.org/docs/navigation-actions)
- [TypeScript 支持](https://reactnavigation.org/docs/typescript)

---

## 💡 总结

**关键点：**

1. ✅ `navigate` - 普通跳转，可返回
2. ✅ `replace` - 替换当前页，不可返回（登录场景）
3. ✅ `push` - 强制推入，允许重复
4. ✅ `reset` - 完全重置，清空历史
5. ✅ 使用 TypeScript 提供类型安全
6. ✅ 合理选择导航方法

记住：**正确的导航方法 + 类型安全 = 良好的用户体验！**

