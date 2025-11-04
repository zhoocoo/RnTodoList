# 🎓 从这里开始你的 React Native 学习之旅

## 👋 欢迎！

恭喜你完成了第一个需求的代码实现！现在是时候深入学习每个知识点了。

---

## 📋 当前进度

✅ **已完成**：Todo 待办事项功能的代码实现

🎯 **下一步**：深入理解代码中的每个知识点

---

## 🗺️ 学习路线图

```
第一阶段：UI 组件与交互
├── ✅ 需求 1.1：Todo 待办事项     ← 你在这里
├── ⏳ 需求 1.2：搜索与筛选
└── ⏳ 需求 1.3：个人中心

第二阶段：高级交互与动画
├── ⏳ 需求 2.1：动画效果
├── ⏳ 需求 2.2：图表统计
└── ⏳ 需求 2.3：消息通知

第三阶段：性能优化与原生集成
└── ...

第四阶段：生产级应用
└── ...
```

---

## 📚 今天的学习任务

### 步骤 1：运行项目 (5 分钟)

```bash
# 确保项目能正常运行
npm start

# 在另一个终端运行（iOS 或 Android）
npm run ios
# 或
npm run android
```

**验证功能：**
1. 能够登录（任意用户名密码）
2. 能够进入待办事项页面
3. 能够添加、完成、删除待办事项
4. 关闭应用重启后数据依然存在

---

### 步骤 2：阅读学习指南 (30-45 分钟)

打开 **`docs/01-Todo功能学习指南.md`**，仔细阅读：

**重点关注：**
1. ✅ useState 的使用和原理
2. ✅ useEffect 的时机和依赖
3. ✅ AsyncStorage 的数据持久化
4. ✅ FlatList 的性能优化
5. ✅ 用户交互的最佳实践

**学习方法：**
- 📖 边看文档边对照代码
- 💭 思考"为什么这样设计"
- 🤔 想想"还能怎么实现"

---

### 步骤 3：代码实践 (30-60 分钟)

在学习指南的"练习任务"部分选择一个完成：

**推荐从这里开始：**

#### 🔰 基础练习 1：添加编辑功能

**需求：** 点击待办事项可以进入编辑模式修改内容

**提示：**
```typescript
// 1. 添加编辑状态
const [editingId, setEditingId] = useState<string | null>(null);
const [editText, setEditText] = useState('');

// 2. 修改点击事件
const handlePress = (item: TodoItem) => {
  if (editingId === item.id) {
    // 保存编辑
  } else {
    // 进入编辑模式
    setEditingId(item.id);
    setEditText(item.text);
  }
};

// 3. 条件渲染输入框或文本
{editingId === item.id ? (
  <TextInput value={editText} onChangeText={setEditText} />
) : (
  <Text>{item.text}</Text>
)}
```

**完成标准：**
- ✅ 点击可进入编辑状态
- ✅ 可以修改文本
- ✅ 保存后更新列表
- ✅ 数据持久化

---

#### 🔰 基础练习 2：添加优先级

**需求：** 待办事项支持设置优先级（高/中/低）

**提示：**
```typescript
// 1. 修改数据类型
interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
  createdAt: number;
}

// 2. 添加优先级选择器
const priorities = [
  { label: '高', value: 'high', color: '#f44336' },
  { label: '中', value: 'medium', color: '#ff9800' },
  { label: '低', value: 'low', color: '#4caf50' },
];

// 3. 渲染优先级标签
<View style={[
  styles.priorityTag,
  { backgroundColor: getPriorityColor(item.priority) }
]}>
  <Text>{getPriorityLabel(item.priority)}</Text>
</View>
```

---

### 步骤 4：深入思考 (15 分钟)

回答以下问题（可以写在笔记里）：

1. **为什么 useState 的更新是异步的？**
   - 提示：React 的批量更新机制

2. **useEffect 的依赖数组如何影响执行时机？**
   - 提示：空数组、有依赖、无依赖的区别

3. **FlatList 和 ScrollView 的区别是什么？**
   - 提示：性能、适用场景

4. **如何优化列表的渲染性能？**
   - 提示：keyExtractor、memo、callback

5. **AsyncStorage 适合存储什么样的数据？**
   - 提示：大小限制、安全性

---

### 步骤 5：代码优化 (可选)

尝试优化现有代码：

#### 优化 1：使用 useCallback
```typescript
// 优化前
const handleToggleComplete = (id: string) => {
  // ...
};

// 优化后
const handleToggleComplete = useCallback((id: string) => {
  setTodos(prev => prev.map(todo =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  ));
}, []);
```

#### 优化 2：使用 useMemo
```typescript
// 计算统计信息
const statistics = useMemo(() => ({
  total: todos.length,
  completed: todos.filter(t => t.completed).length,
  pending: todos.filter(t => !t.completed).length,
}), [todos]);
```

#### 优化 3：抽取自定义 Hook
```typescript
// hooks/useTodos.ts
export function useTodos() {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTodos();
  }, []);

  const addTodo = useCallback((text: string) => {
    // ...
  }, [todos]);

  const toggleTodo = useCallback((id: string) => {
    // ...
  }, [todos]);

  return { todos, loading, addTodo, toggleTodo };
}
```

---

## ✅ 完成检查清单

在进入下一个需求之前，确保你已经：

- [ ] 运行了项目并测试了所有功能
- [ ] 完整阅读了学习指南
- [ ] 理解了 10 个核心知识点
- [ ] 完成了至少 1 个基础练习
- [ ] 回答了 5 个思考问题
- [ ] （可选）尝试了代码优化

---

## 🎯 学习目标达成度

### 核心知识（必须掌握）
- [ ] useState 的使用
- [ ] useEffect 的依赖管理
- [ ] FlatList 的基本用法
- [ ] AsyncStorage 的读写
- [ ] 触摸事件处理
- [ ] TypeScript 类型定义

### 进阶知识（建议掌握）
- [ ] useCallback 优化
- [ ] useMemo 缓存计算
- [ ] 自定义 Hook
- [ ] 性能优化技巧

---

## 📅 时间规划建议

**第 1 天（2-3 小时）：**
- ✅ 运行项目
- ✅ 阅读学习指南前半部分
- ✅ 理解核心概念

**第 2 天（2-3 小时）：**
- ✅ 阅读学习指南后半部分
- ✅ 完成 1-2 个基础练习
- ✅ 思考问题并做笔记

**第 3 天（1-2 小时）：**
- ✅ 代码优化
- ✅ 总结知识点
- ✅ 准备下一个需求

---

## 🚀 准备好了吗？

完成当前学习任务后，你将：

1. ✅ 深入理解 React Hooks
2. ✅ 掌握列表渲染和优化
3. ✅ 熟悉数据持久化方案
4. ✅ 具备独立开发简单功能的能力

**接下来：**
- 如果已经完成，进入 **需求 1.2：搜索与筛选**
- 如果还有疑问，重新阅读相关章节
- 如果想深入，查看官方文档和进阶练习

---

## 💡 学习小贴士

### 遇到问题时：
1. 🔍 先看报错信息，尝试理解错误原因
2. 📖 查阅官方文档
3. 🔎 搜索相关问题（关键词很重要）
4. 🧪 创建最小复现案例
5. 🤔 思考问题本质

### 学习方法：
1. **主动学习** - 不只是看，要动手实践
2. **深度思考** - 理解"为什么"比"怎么做"更重要
3. **记录总结** - 写博客或笔记巩固知识
4. **代码重构** - 写完后想想如何改进
5. **持续练习** - 编程是实践技能

---

## 📞 需要帮助？

### 官方资源
- [React Native 文档](https://reactnative.dev/)
- [React 文档](https://react.dev/)
- [TypeScript 文档](https://www.typescriptlang.org/)

### 社区资源
- [Stack Overflow](https://stackoverflow.com/questions/tagged/react-native)
- [GitHub Issues](https://github.com/facebook/react-native/issues)
- [Discord 社区](https://discord.com/invite/reactiflux)

---

## 🎉 开始学习吧！

记住：**学习编程没有捷径，唯有不断实践！**

现在打开 `docs/01-Todo功能学习指南.md`，开始你的深度学习之旅！

**加油！💪**

