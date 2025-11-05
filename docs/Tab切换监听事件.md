# 🎯 Tab 切换监听与标题更新

## 📚 完整解决方案

### 问题
如何监听 Tab 切换事件，并动态更新父级导航栏的标题？

### 解决方案

使用 `screenListeners` 和 `listeners` 两种方式：

---

## 方法 1：使用 screenListeners（推荐）✨

**适用场景**：自动监听所有 Tab 的状态变化

```typescript
<Tab.Navigator
  screenListeners={({ navigation }) => ({
    // 监听导航状态变化
    state: (e) => {
      // 获取当前激活的路由
      const state = e.data.state;
      const currentRoute = state.routes[state.index];
      
      // 根据当前路由更新父级导航的标题
      if (currentRoute.name === 'UserList') {
        navigation.setOptions({ title: '用户列表' });
      } else if (currentRoute.name === 'TodoList') {
        navigation.setOptions({ title: '待办事项' });
      }
    },
  })}
>
  {/* Tab.Screen 组件 */}
</Tab.Navigator>
```

**优点：**
- ✅ 集中管理，代码简洁
- ✅ 自动响应所有状态变化
- ✅ 包括手势滑动和返回操作

---

## 方法 2：使用每个 Tab 的 listeners

**适用场景**：需要为每个 Tab 单独处理逻辑

```typescript
<Tab.Screen  
  name="UserList" 
  component={UserListScreen}
  options={{
    title: '用户列表',
    headerShown: false,
    tabBarIcon: UserListIcon,
  }}
  listeners={({ navigation }) => ({
    // 监听 Tab 按压事件
    tabPress: () => {
      console.log('用户列表 Tab 被点击');
      // 更新父级导航的标题
      navigation.getParent()?.setOptions({ 
        title: '用户列表',
      });
    },
  })}
/>
```

**优点：**
- ✅ 灵活控制每个 Tab 的行为
- ✅ 可以添加自定义逻辑
- ✅ 可以阻止默认行为（使用 `e.preventDefault()`）

---

## 完整示例代码

```typescript
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import UserListScreen from '../screens/UserListScreen';
import TodoListScreen from '../screens/TodoListScreen';

const Tab = createBottomTabNavigator();

export default function HomeTabs() {
  return (
    <Tab.Navigator
      initialRouteName="UserList"
      // 方法 1：全局监听状态变化
      screenListeners={({ navigation }) => ({
        state: (e) => {
          const state = e.data.state;
          const currentRoute = state.routes[state.index];
          
          // 动态更新标题
          if (currentRoute.name === 'UserList') {
            navigation.setOptions({ title: '用户列表' });
          } else if (currentRoute.name === 'TodoList') {
            navigation.setOptions({ title: '待办事项' });
          }
        },
      })}
    >
      <Tab.Screen  
        name="UserList" 
        component={UserListScreen}
        options={{
          title: '用户列表',
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => (
            <Icon 
              name={focused ? 'people' : 'people-outline'} 
              size={size} 
              color={color} 
            />
          ),
        }}
        // 方法 2：单独监听点击事件
        listeners={({ navigation }) => ({
          tabPress: () => {
            console.log('用户列表 Tab 被点击');
            navigation.getParent()?.setOptions({ 
              title: '用户列表',
            });
          },
        })}
      />
      
      <Tab.Screen 
        name="TodoList" 
        component={TodoListScreen}
        options={{ 
          title: '待办事项',
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => (
            <Icon 
              name={focused ? 'checkmark-done-circle' : 'checkmark-done-circle-outline'} 
              size={size} 
              color={color} 
            />
          ),
        }}
        listeners={({ navigation }) => ({
          tabPress: () => {
            console.log('待办事项 Tab 被点击');
            navigation.getParent()?.setOptions({ 
              title: '待办事项',
            });
          },
        })}
      />
    </Tab.Navigator>
  );
}
```

---

## 🔑 关键 API 说明

### 1. screenListeners

**用途**：为整个 Navigator 添加监听器

**可监听的事件：**
- `state` - 导航状态变化
- `focus` - 获得焦点
- `blur` - 失去焦点

**参数：**
```typescript
screenListeners={({ navigation, route }) => ({
  state: (e) => {
    // e.data.state 包含当前导航状态
    // e.data.state.index 是当前激活的索引
    // e.data.state.routes 是所有路由
  },
})}
```

### 2. listeners (Tab.Screen)

**用途**：为单个 Screen 添加监听器

**可监听的事件：**
- `tabPress` - Tab 被点击
- `tabLongPress` - Tab 被长按
- `focus` - 获得焦点
- `blur` - 失去焦点

**参数：**
```typescript
listeners={({ navigation, route }) => ({
  tabPress: (e) => {
    // 可以使用 e.preventDefault() 阻止默认行为
    // e.preventDefault();
    
    // 自定义逻辑
    console.log('Tab 被点击');
  },
})}
```

### 3. navigation.setOptions()

**用途**：动态更新当前 Screen 的 options

```typescript
navigation.setOptions({
  title: '新标题',
  headerShown: true,
  headerStyle: {
    backgroundColor: '#f4511e',
  },
  headerTintColor: '#fff',
});
```

### 4. navigation.getParent()

**用途**：获取父级导航器

```typescript
// 更新父级导航的标题
navigation.getParent()?.setOptions({ 
  title: '用户列表',
});
```

---

## 💡 实用技巧

### 技巧 1：阻止默认导航行为

```typescript
listeners={({ navigation }) => ({
  tabPress: (e) => {
    // 阻止默认跳转
    e.preventDefault();
    
    // 执行自定义逻辑
    if (needsConfirmation) {
      Alert.alert('确认', '是否离开当前页面？', [
        { text: '取消' },
        { 
          text: '确定', 
          onPress: () => {
            // 手动导航
            navigation.navigate('UserList');
          } 
        },
      ]);
    }
  },
})}
```

### 技巧 2：根据状态动态更新标题

```typescript
screenListeners={({ navigation }) => ({
  state: (e) => {
    const state = e.data.state;
    const currentRoute = state.routes[state.index];
    
    // 可以根据其他条件动态设置
    const titles = {
      UserList: '用户列表',
      TodoList: '待办事项',
      Profile: '个人中心',
    };
    
    const title = titles[currentRoute.name] || '首页';
    navigation.setOptions({ title });
  },
})}
```

### 技巧 3：添加 Badge（徽章）

```typescript
listeners={({ navigation }) => ({
  tabPress: () => {
    // 清除徽章
    navigation.setOptions({
      tabBarBadge: undefined,
    });
  },
  focus: () => {
    // Tab 获得焦点时的逻辑
    console.log('Tab focused');
  },
})}
```

### 技巧 4：长按事件

```typescript
listeners={({ navigation }) => ({
  tabLongPress: () => {
    Alert.alert('长按', '你长按了这个 Tab');
  },
})}
```

---

## 🎨 更新标题样式

除了更新标题文本，还可以更新样式：

```typescript
navigation.setOptions({
  title: '用户列表',
  headerStyle: {
    backgroundColor: '#2196F3',
  },
  headerTintColor: '#fff',
  headerTitleStyle: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  // 右侧按钮
  headerRight: () => (
    <TouchableOpacity onPress={() => console.log('搜索')}>
      <Icon name="search" size={24} color="#fff" />
    </TouchableOpacity>
  ),
});
```

---

## 🐛 常见问题

### Q1: navigation.setOptions() 不生效？

**原因：** 可能是在 Tab Navigator 内部调用，需要更新父级

**解决：**
```typescript
// ❌ 错误：只更新了 Tab Navigator 的选项
navigation.setOptions({ title: '新标题' });

// ✅ 正确：更新父级 Stack Navigator 的选项
navigation.getParent()?.setOptions({ title: '新标题' });
```

### Q2: 如何在 Screen 组件内监听 Tab 切换？

**解决：** 使用 `useEffect` 和 `navigation.addListener`

```typescript
// 在 UserListScreen.tsx 中
import { useEffect } from 'react';
import { useFocusEffect } from '@react-navigation/native';

function UserListScreen({ navigation }) {
  // 方法 1：使用 useFocusEffect
  useFocusEffect(() => {
    console.log('Screen 获得焦点');
    // 更新父级标题
    navigation.getParent()?.setOptions({ 
      title: '用户列表' 
    });
  });
  
  // 方法 2：使用 useEffect
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      console.log('Screen 获得焦点');
    });
    
    return unsubscribe;
  }, [navigation]);
}
```

### Q3: 如何传递额外参数？

```typescript
listeners={({ navigation, route }) => ({
  tabPress: () => {
    // 可以访问 route.params
    console.log('参数:', route.params);
    
    // 可以传递参数给父级
    navigation.getParent()?.setOptions({ 
      title: `${route.params?.username || '用户'}列表`,
    });
  },
})}
```

---

## 📚 参考资源

- [React Navigation - Navigation Events](https://reactnavigation.org/docs/navigation-events)
- [React Navigation - Tab Navigator](https://reactnavigation.org/docs/bottom-tab-navigator/)
- [React Navigation - Options](https://reactnavigation.org/docs/screen-options)

---

## 💡 总结

**监听 Tab 切换的两种方式：**

1. **screenListeners** - 全局监听，适合统一处理
2. **listeners** - 单个监听，适合自定义逻辑

**更新标题的方式：**

1. **navigation.setOptions()** - 更新当前 Screen
2. **navigation.getParent()?.setOptions()** - 更新父级 Navigator

**关键点：**
- ✅ Tab Navigator 内部需要使用 `getParent()` 访问父级
- ✅ `screenListeners` 的 `state` 事件会在状态改变时触发
- ✅ `tabPress` 只在点击 Tab 时触发，不包括手势滑动
- ✅ 使用 TypeScript 时注意类型定义

现在你可以完美地控制 Tab 切换和标题更新了！🎉

