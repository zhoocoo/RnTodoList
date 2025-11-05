# 🎯 配置驱动的 Tab 管理模式

## 💡 核心思想

**集中配置，单一数据源（Single Source of Truth）**

将所有 Tab 的配置集中在一个对象中，避免重复定义，便于维护。

---

## ✨ 优化方案

### 方式 1：配置对象模式（推荐）⭐⭐⭐

```typescript
// Tab 配置：集中管理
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
  return (
    <Tab.Navigator
      // 从配置对象中获取 title
      screenListeners={({ navigation }) => ({
        state: (e) => {
          const currentRoute = e.data.state.routes[e.data.state.index];
          const config = TAB_CONFIGS[currentRoute.name as keyof typeof TAB_CONFIGS];
          const title = config?.title || currentRoute.name;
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
```

**优点：**
- ✅ 单一数据源：title 只定义一次
- ✅ 易于维护：添加新 Tab 只需修改配置对象
- ✅ 类型安全：TypeScript 自动推断类型
- ✅ 可扩展：容易添加更多配置项

---

## 🎨 完整示例

```typescript
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

// 图标组件
const UserListIcon = ({ focused, color, size }) => (
  <Icon name={focused ? 'people' : 'people-outline'} size={size} color={color} />
);

const TodoListIcon = ({ focused, color, size }) => (
  <Icon name={focused ? 'checkmark-done-circle' : 'checkmark-done-circle-outline'} size={size} color={color} />
);

// ⭐ 集中配置：所有 Tab 的信息都在这里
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
  Profile: {
    title: '个人中心',
    component: ProfileScreen,
    icon: ProfileIcon,
  },
} as const;

export default function HomeTabs() {
  const Tab = createBottomTabNavigator();

  return (
    <Tab.Navigator
      screenListeners={({ navigation }) => ({
        state: (e) => {
          const currentRoute = e.data.state.routes[e.data.state.index];
          // 直接从配置对象获取 title
          const config = TAB_CONFIGS[currentRoute.name as keyof typeof TAB_CONFIGS];
          const title = config?.title || currentRoute.name;
          navigation.getParent()?.setOptions({ title });
        },
      })}
    >
      {/* 动态渲染所有 Tab */}
      {Object.entries(TAB_CONFIGS).map(([name, config]) => (
        <Tab.Screen  
          key={name}
          name={name} 
          component={config.component}
          options={{
            title: config.title,  // ← 这里定义
            headerShown: false,
            tabBarIcon: config.icon,
          }}
        />
      ))}
    </Tab.Navigator>
  );
}
```

---

## 📊 对比：配置模式 vs 重复定义

### ❌ 重复定义（不推荐）

```typescript
<Tab.Navigator
  screenListeners={({ navigation }) => ({
    state: (e) => {
      const currentRoute = e.data.state.routes[e.data.state.index];
      // ⚠️ 在这里重复定义 title
      if (currentRoute.name === 'UserList') {
        navigation.getParent()?.setOptions({ title: '用户列表' });
      } else if (currentRoute.name === 'TodoList') {
        navigation.getParent()?.setOptions({ title: '待办事项' });
      }
    },
  })}
>
  <Tab.Screen 
    name="UserList"
    component={UserListScreen}
    options={{
      title: '用户列表',  // ← 这里定义了一次
      // ...
    }}
  />
  <Tab.Screen 
    name="TodoList"
    component={TodoListScreen}
    options={{
      title: '待办事项',  // ← 这里又定义了一次
      // ...
    }}
  />
</Tab.Navigator>
```

**问题：**
- ❌ title 定义了两次，容易不一致
- ❌ 添加新 Tab 需要修改多处
- ❌ 代码冗长，难以维护

---

### ✅ 配置驱动（推荐）

```typescript
// ⭐ 只定义一次
const TAB_CONFIGS = {
  UserList: { title: '用户列表', component: UserListScreen, icon: UserListIcon },
  TodoList: { title: '待办事项', component: TodoListScreen, icon: TodoListIcon },
};

<Tab.Navigator
  screenListeners={({ navigation }) => ({
    state: (e) => {
      const currentRoute = e.data.state.routes[e.data.state.index];
      // 从配置对象获取 title
      const config = TAB_CONFIGS[currentRoute.name];
      navigation.getParent()?.setOptions({ title: config?.title });
    },
  })}
>
  {Object.entries(TAB_CONFIGS).map(([name, config]) => (
    <Tab.Screen key={name} name={name} component={config.component} options={{ title: config.title, tabBarIcon: config.icon }} />
  ))}
</Tab.Navigator>
```

**优点：**
- ✅ title 只定义一次，确保一致性
- ✅ 添加新 Tab 只需修改配置对象
- ✅ 代码简洁，易于维护

---

## 🚀 进阶用法

### 1. 添加更多配置项

```typescript
const TAB_CONFIGS = {
  UserList: {
    title: '用户列表',
    component: UserListScreen,
    icon: UserListIcon,
    badge: 5,  // 徽章
    headerStyle: { backgroundColor: '#2196F3' },  // 自定义样式
  },
  TodoList: {
    title: '待办事项',
    component: TodoListScreen,
    icon: TodoListIcon,
    badge: undefined,
    headerStyle: { backgroundColor: '#4CAF50' },
  },
} as const;

// 使用时
screenListeners={({ navigation }) => ({
  state: (e) => {
    const currentRoute = e.data.state.routes[e.data.state.index];
    const config = TAB_CONFIGS[currentRoute.name as keyof typeof TAB_CONFIGS];
    
    navigation.getParent()?.setOptions({ 
      title: config?.title,
      headerStyle: config?.headerStyle,  // 应用自定义样式
    });
  },
})}
```

### 2. 动态配置（根据权限）

```typescript
const TAB_CONFIGS = {
  UserList: { title: '用户列表', component: UserListScreen, icon: UserListIcon },
  TodoList: { title: '待办事项', component: TodoListScreen, icon: TodoListIcon },
  Admin: { title: '管理', component: AdminScreen, icon: AdminIcon, requireAdmin: true },
};

// 过滤配置
const visibleTabs = Object.entries(TAB_CONFIGS).filter(([name, config]) => {
  if (config.requireAdmin && !isAdmin) return false;
  return true;
});

// 渲染过滤后的 Tab
{visibleTabs.map(([name, config]) => (
  <Tab.Screen key={name} name={name} {...config} />
))}
```

### 3. 国际化支持

```typescript
import { useTranslation } from 'react-i18next';

const TAB_CONFIGS = {
  UserList: { titleKey: 'tabs.userList', component: UserListScreen, icon: UserListIcon },
  TodoList: { titleKey: 'tabs.todoList', component: TodoListScreen, icon: TodoListIcon },
};

export default function HomeTabs() {
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      screenListeners={({ navigation }) => ({
        state: (e) => {
          const currentRoute = e.data.state.routes[e.data.state.index];
          const config = TAB_CONFIGS[currentRoute.name];
          const title = config ? t(config.titleKey) : currentRoute.name;
          navigation.getParent()?.setOptions({ title });
        },
      })}
    >
      {Object.entries(TAB_CONFIGS).map(([name, config]) => (
        <Tab.Screen 
          key={name}
          name={name}
          component={config.component}
          options={{
            title: t(config.titleKey),
            tabBarIcon: config.icon,
          }}
        />
      ))}
    </Tab.Navigator>
  );
}
```

---

## 💡 最佳实践总结

### ✅ 推荐做法

1. **集中配置**：所有 Tab 配置放在一个对象中
2. **单一数据源**：每个配置项只定义一次
3. **动态渲染**：使用 `map` 渲染 Tab
4. **类型安全**：使用 TypeScript 的 `as const`

### ❌ 避免做法

1. **重复定义**：在多处定义相同的配置
2. **硬编码**：在 `if-else` 中重复写逻辑
3. **缺少类型**：不使用 TypeScript 类型推断

---

## 🎯 关键代码模板

```typescript
// 1️⃣ 定义配置对象
const TAB_CONFIGS = {
  TabName: {
    title: '标题',
    component: Component,
    icon: IconComponent,
  },
} as const;

// 2️⃣ 在 screenListeners 中使用
screenListeners={({ navigation }) => ({
  state: (e) => {
    const currentRoute = e.data.state.routes[e.data.state.index];
    const config = TAB_CONFIGS[currentRoute.name as keyof typeof TAB_CONFIGS];
    navigation.getParent()?.setOptions({ title: config?.title });
  },
})}

// 3️⃣ 动态渲染 Tab
{Object.entries(TAB_CONFIGS).map(([name, config]) => (
  <Tab.Screen key={name} name={name} component={config.component} options={{ title: config.title, tabBarIcon: config.icon }} />
))}
```

---

**这样就实现了从配置对象中获取 title，避免了重复定义！** ✨

