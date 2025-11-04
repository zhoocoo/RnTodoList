# 📚 Todo 功能学习指南

## 🎯 学习目标

通过实现 Todo 待办事项功能，你将学会：
1. ✅ React State 和 Hooks 的深入使用
2. ✅ 列表渲染与交互
3. ✅ 本地数据持久化
4. ✅ 组件生命周期
5. ✅ 条件渲染与样式处理
6. ✅ 用户交互优化

---

## 📖 核心知识点详解

### 1. useState - 状态管理

```typescript
const [todos, setTodos] = useState<TodoItem[]>([]);
const [inputText, setInputText] = useState('');
const [loading, setLoading] = useState(true);
```

**💡 知识点：**
- `useState` 是 React Hook，用于在函数组件中添加状态
- 第一个参数是当前状态值，第二个是更新状态的函数
- 状态更新会触发组件重新渲染
- TypeScript 泛型 `<TodoItem[]>` 提供类型安全

**🤔 思考：**
- 为什么更新状态要用 `setTodos` 而不是直接修改 `todos`？
- 答：React 需要通过 setState 来知道状态变化，直接修改不会触发重新渲染

---

### 2. useEffect - 副作用处理

```typescript
useEffect(() => {
  loadTodos();
}, []);
```

**💡 知识点：**
- `useEffect` 用于处理副作用（数据获取、订阅、手动 DOM 操作等）
- 第二个参数 `[]` 是依赖数组，空数组表示只在组件挂载时执行一次
- 相当于类组件的 `componentDidMount`

**🤔 思考：**
- 如果不传第二个参数会怎样？
- 答：每次组件渲染都会执行，可能导致无限循环

**其他使用场景：**
```typescript
// 依赖某个状态变化
useEffect(() => {
  console.log('todos 变化了');
}, [todos]);

// 清理函数（组件卸载时执行）
useEffect(() => {
  const timer = setInterval(() => {}, 1000);
  return () => clearInterval(timer); // 清理定时器
}, []);
```

---

### 3. 数据持久化 - AsyncStorage

```typescript
// 保存数据
await AsyncStorage.setItem('todos', JSON.stringify(todos));

// 读取数据
const jsonValue = await AsyncStorage.getItem('todos');
const todos = JSON.parse(jsonValue);

// 删除数据
await AsyncStorage.removeItem('todos');
```

**💡 知识点：**
- AsyncStorage 是 React Native 的本地存储方案
- 只能存储字符串，所以需要 `JSON.stringify` 和 `JSON.parse`
- 异步操作，需要使用 `async/await`
- 类似于 Web 的 localStorage，但是异步的

**⚠️ 注意事项：**
1. 不要存储敏感信息（密码、token 等应加密）
2. 数据量不要太大（建议小于 2MB）
3. 总是要做错误处理
4. 复杂数据建议使用数据库（Realm、SQLite）

---

### 4. FlatList - 高性能列表

```typescript
<FlatList
  data={todos}
  renderItem={renderTodoItem}
  keyExtractor={item => item.id}
  ListEmptyComponent={renderEmptyState}
/>
```

**💡 知识点：**
- `FlatList` 是 RN 的高性能列表组件，支持虚拟滚动
- `data`：数据源数组
- `renderItem`：渲染每一项的函数
- `keyExtractor`：提取唯一 key，类似 React 的 key prop
- `ListEmptyComponent`：数据为空时显示的组件

**🚀 性能优化技巧：**
```typescript
<FlatList
  // 优化渲染
  removeClippedSubviews={true}
  maxToRenderPerBatch={10}
  updateCellsBatchingPeriod={50}
  initialNumToRender={10}
  windowSize={10}
  
  // 下拉刷新
  refreshing={refreshing}
  onRefresh={handleRefresh}
  
  // 上拉加载更多
  onEndReached={loadMore}
  onEndReachedThreshold={0.5}
  
  // 分隔符
  ItemSeparatorComponent={() => <View style={{height: 10}} />}
/>
```

---

### 5. 条件渲染

```typescript
// 方式1：三元运算符
{loading ? <LoadingView /> : <ContentView />}

// 方式2：&&运算符
{todos.length > 0 && <Text>共{todos.length}项</Text>}

// 方式3：早return
if (loading) {
  return <LoadingView />;
}
return <ContentView />;
```

**💡 知识点：**
- React Native 中的条件渲染和 React Web 一致
- 选择合适的方式可以提高代码可读性
- 注意 `0` 和 `false` 会被渲染出来

---

### 6. 样式处理

```typescript
// 动态样式
<Text style={[
  styles.todoText,
  item.completed && styles.todoTextCompleted
]}>
  {item.text}
</Text>

// 内联样式（不推荐，性能差）
<View style={{backgroundColor: 'red', padding: 10}}>

// StyleSheet.create（推荐）
const styles = StyleSheet.create({
  todoText: {
    fontSize: 16,
    color: '#333',
  },
  todoTextCompleted: {
    color: '#999',
    textDecorationLine: 'line-through',
  },
});
```

**💡 知识点：**
- 使用数组组合多个样式
- 后面的样式会覆盖前面的（类似 CSS 的优先级）
- `StyleSheet.create` 会优化性能和类型检查

---

### 7. 用户交互

```typescript
// 点击事件
<TouchableOpacity
  onPress={() => handleToggleComplete(item.id)}
  onLongPress={() => handleDeleteTodo(item.id)}
  activeOpacity={0.7}
>
  <Text>{item.text}</Text>
</TouchableOpacity>
```

**💡 知识点：**
- `TouchableOpacity`：点击时有透明度变化
- `TouchableHighlight`：点击时有高亮背景
- `TouchableWithoutFeedback`：无视觉反馈
- `Pressable`：新的统一触摸组件（推荐）

**🆚 对比：**
```typescript
// Pressable 更灵活
<Pressable
  onPress={handlePress}
  onLongPress={handleLongPress}
  style={({pressed}) => [
    styles.button,
    pressed && styles.buttonPressed
  ]}
>
  {({pressed}) => (
    <Text>{pressed ? '按下中' : '正常'}</Text>
  )}
</Pressable>
```

---

### 8. Alert 弹窗

```typescript
Alert.alert(
  '确认删除',
  `确定要删除"${text}"吗？`,
  [
    { text: '取消', style: 'cancel' },
    {
      text: '删除',
      style: 'destructive',
      onPress: () => {
        // 删除逻辑
      },
    },
  ]
);
```

**💡 知识点：**
- Alert 是原生弹窗，样式由系统决定
- iOS 和 Android 显示效果不同
- `style: 'destructive'` 在 iOS 上显示为红色
- `style: 'cancel'` 在 iOS 上字体加粗

---

### 9. KeyboardAvoidingView - 键盘遮挡处理

```typescript
<KeyboardAvoidingView
  style={styles.container}
  behavior={Platform.OS === 'ios' ? 'padding' : undefined}
>
  <TextInput />
</KeyboardAvoidingView>
```

**💡 知识点：**
- 解决键盘弹出遮挡输入框的问题
- iOS 使用 `padding` 或 `position`
- Android 通常不需要（系统自动处理）

**其他方案：**
```typescript
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

<KeyboardAwareScrollView>
  <TextInput />
</KeyboardAwareScrollView>
```

---

### 10. TypeScript 类型定义

```typescript
// 定义数据类型
export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

// 使用类型
const [todos, setTodos] = useState<TodoItem[]>([]);

// 函数类型
const handleAddTodo = (): void => {
  // ...
};

// 参数类型
const renderTodoItem = ({ item }: { item: TodoItem }) => {
  // ...
};
```

**💡 知识点：**
- TypeScript 提供类型安全，减少运行时错误
- 接口（interface）定义对象结构
- 泛型提供灵活的类型约束

---

## 🎨 UI/UX 设计要点

### 1. 视觉反馈
- ✅ 按钮有点击效果（透明度变化）
- ✅ 完成的项目有视觉区分（划线、变灰）
- ✅ 空状态有友好提示

### 2. 交互设计
- ✅ 点击切换完成状态（快速操作）
- ✅ 长按删除（防误触）
- ✅ 删除有二次确认
- ✅ 键盘回车键直接添加

### 3. 信息架构
- ✅ 统计信息在顶部（一目了然）
- ✅ 输入框在列表上方（符合习惯）
- ✅ 提示文本在底部（不干扰主流程）

---

## 🔧 常见问题与解决

### Q1: 为什么数据不持久化？
```typescript
// ❌ 错误：忘记调用保存函数
const handleAddTodo = () => {
  setTodos([...todos, newTodo]);
  // 忘记调用 saveTodos
};

// ✅ 正确：
const handleAddTodo = () => {
  const newTodos = [...todos, newTodo];
  setTodos(newTodos);
  saveTodos(newTodos); // 记得保存
};
```

### Q2: 为什么状态更新不及时？
```typescript
// ❌ 错误：状态更新是异步的
setTodos([...todos, newTodo]);
console.log(todos); // 这里还是旧值！

// ✅ 正确：使用 useEffect 监听变化
useEffect(() => {
  console.log('todos 更新了', todos);
}, [todos]);
```

### Q3: FlatList 滚动性能差？
```typescript
// ✅ 优化建议：
<FlatList
  // 1. 使用 keyExtractor
  keyExtractor={item => item.id}
  
  // 2. 优化渲染项
  getItemLayout={(data, index) => ({
    length: ITEM_HEIGHT,
    offset: ITEM_HEIGHT * index,
    index,
  })}
  
  // 3. 避免在 renderItem 中创建新函数
  renderItem={renderTodoItem} // 提取到外面
/>
```

---

## 🚀 进阶优化建议

### 1. 使用 useCallback 优化性能
```typescript
const handleToggleComplete = useCallback((id: string) => {
  setTodos(prev => prev.map(todo =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  ));
}, []);
```

### 2. 使用 useMemo 缓存计算结果
```typescript
const statistics = useMemo(() => ({
  total: todos.length,
  completed: todos.filter(t => t.completed).length,
  pending: todos.filter(t => !t.completed).length,
}), [todos]);
```

### 3. 防抖输入（搜索功能）
```typescript
import { debounce } from 'lodash';

const handleSearch = debounce((text: string) => {
  // 搜索逻辑
}, 300);
```

### 4. 乐观更新（先更新 UI，再保存）
```typescript
const handleToggleComplete = async (id: string) => {
  // 1. 立即更新 UI
  const newTodos = todos.map(todo =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  setTodos(newTodos);
  
  // 2. 后台保存（失败时回滚）
  try {
    await saveTodos(newTodos);
  } catch (error) {
    setTodos(todos); // 回滚
    Alert.alert('保存失败');
  }
};
```

---

## 📝 练习任务

### 基础练习
1. ✍️ 添加编辑功能（点击进入编辑模式）
2. ✍️ 添加优先级标签（高/中/低）
3. ✍️ 添加分类功能
4. ✍️ 添加搜索过滤

### 进阶练习
1. 🔥 实现拖拽排序
2. 🔥 添加截止日期提醒
3. 🔥 添加子任务功能
4. 🔥 数据同步到服务器

### 挑战练习
1. 🚀 实现撤销/重做功能
2. 🚀 添加数据导出/导入
3. 🚀 实现协作功能（多人共享）
4. 🚀 添加语音输入

---

## 🎓 总结

通过完成这个 Todo 功能，你应该已经掌握了：

1. ✅ **状态管理**：useState 和 useEffect 的使用
2. ✅ **列表渲染**：FlatList 的核心 API
3. ✅ **数据持久化**：AsyncStorage 的读写操作
4. ✅ **用户交互**：触摸事件、弹窗、键盘处理
5. ✅ **样式处理**：动态样式、条件渲染
6. ✅ **TypeScript**：类型定义和类型安全

这些都是 React Native 开发的基础核心知识，掌握好它们，你就可以开发大部分常见功能了！

---

## 📚 延伸阅读

- [React Hooks 官方文档](https://react.dev/reference/react)
- [React Native FlatList](https://reactnative.dev/docs/flatlist)
- [AsyncStorage 文档](https://react-native-async-storage.github.io/async-storage/)
- [TypeScript 中文文档](https://www.typescriptlang.org/zh/)

---

**下一步：** 完成基础练习后，我们将进入第二个需求：优化用户列表（添加搜索与筛选）！

