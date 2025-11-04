# React Native 学习路径 - 实战进阶

基于当前项目的循序渐进学习计划，每个阶段都有明确的需求和学习目标。

---

## 📚 当前项目结构
```
✅ 已完成：
- 用户登录功能（表单、状态管理）
- 路由导航（Stack Navigator）
- 用户列表（FlatList）
- 用户详情页（路由传参）
- 本地存储（AsyncStorage）
- 网络请求（Axios）
```

---

## 🎯 第一阶段：UI 组件与交互（基础强化）

### 需求 1.1：添加 Todo 待办事项功能 ⭐⭐
**学习目标：** 
- 深入理解 State 和 Props
- 掌握列表的增删改操作
- 学习组件拆分与复用

**功能要求：**
1. 新增 TodoListScreen 页面
2. 输入框添加待办事项
3. 点击项目标记完成/未完成
4. 长按删除待办事项
5. 待办事项数据持久化到 AsyncStorage
6. 显示已完成/未完成的统计

**涉及知识点：**
- TextInput 组件
- TouchableOpacity / Pressable
- FlatList 的增删改
- AsyncStorage 存储复杂数据
- useState 状态管理
- 条件渲染

---

### 需求 1.2：优化用户列表 - 添加搜索与筛选 ⭐⭐
**学习目标：**
- 受控组件与非受控组件
- 数组方法的应用（filter, map）
- 实时搜索的性能优化

**功能要求：**
1. 在 UserListScreen 顶部添加搜索框
2. 实时搜索用户名或邮箱
3. 添加下拉刷新功能
4. 添加上拉加载更多（分页）
5. 空状态提示

**涉及知识点：**
- TextInput 实时监听
- filter 数组筛选
- RefreshControl 下拉刷新
- FlatList 的 onEndReached
- useCallback 性能优化

---

### 需求 1.3：个人中心页面 ⭐⭐
**学习目标：**
- Tab 导航的使用
- ScrollView 与布局
- Image 组件与头像处理

**功能要求：**
1. 新增 ProfileScreen 个人中心页
2. 显示用户头像（支持选择本地图片）
3. 显示用户信息（昵称、邮箱等）
4. 设置项列表（修改密码、清除缓存等）
5. 切换主题（亮色/暗色模式）
6. 添加 Bottom Tab 导航（用户列表、待办事项、个人中心）

**涉及知识点：**
- Bottom Tab Navigator
- Image 与 ImagePicker
- ScrollView 布局
- Modal 弹窗组件
- Context API（主题管理）
- Appearance（系统主题检测）

---

## 🎯 第二阶段：高级交互与动画（进阶）

### 需求 2.1：添加动画效果 ⭐⭐⭐
**学习目标：**
- Animated API 的使用
- 手势交互
- 提升用户体验

**功能要求：**
1. 登录按钮添加点击缩放动画
2. 列表项添加滑入动画
3. 待办事项完成时的划线动画
4. 添加 Skeleton 骨架屏加载效果
5. 侧滑删除待办事项

**涉及知识点：**
- Animated API（Animated.Value）
- useAnimatedValue / useSharedValue
- LayoutAnimation
- PanResponder 手势处理
- react-native-gesture-handler

---

### 需求 2.2：图表统计页面 ⭐⭐⭐
**学习目标：**
- 第三方库集成
- 数据可视化
- Dimensions 响应式布局

**功能要求：**
1. 新增 StatisticsScreen 统计页
2. 展示待办事项完成率（饼图）
3. 每日完成数量（柱状图）
4. 周/月维度切换
5. 响应式适配不同屏幕尺寸

**涉及知识点：**
- react-native-chart-kit 或 victory-native
- Dimensions 获取屏幕尺寸
- 日期处理（dayjs）
- useWindowDimensions Hook
- 横屏适配

---

### 需求 2.3：消息通知功能 ⭐⭐⭐
**学习目标：**
- 本地通知
- 定时任务
- 权限请求

**功能要求：**
1. 待办事项支持设置提醒时间
2. 到时推送本地通知
3. 通知栏显示待办内容
4. 点击通知跳转到对应页面
5. 权限申请与处理

**涉及知识点：**
- @notifee/react-native 或 react-native-push-notification
- DateTimePicker
- PermissionsAndroid
- Deep Linking
- Background Tasks

---

## 🎯 第三阶段：性能优化与原生集成（高级）

### 需求 3.1：性能优化实战 ⭐⭐⭐⭐
**学习目标：**
- 性能分析与优化
- 内存管理
- 渲染优化

**功能要求：**
1. 使用 React DevTools 分析性能
2. 优化长列表渲染（使用 RecyclerListView）
3. 图片懒加载与缓存
4. 代码分割与懒加载
5. 使用 useMemo 和 useCallback 减少重渲染

**涉及知识点：**
- React.memo
- useMemo / useCallback
- FlatList 优化技巧
- Image 缓存策略
- flipper 调试工具

---

### 需求 3.2：相机与相册功能 ⭐⭐⭐⭐
**学习目标：**
- 原生模块的使用
- 媒体文件处理
- 跨平台兼容

**功能要求：**
1. 拍照上传头像
2. 选择相册图片
3. 图片裁剪与压缩
4. 多图上传（最多 9 张）
5. 视频录制与播放

**涉及知识点：**
- react-native-image-picker
- react-native-image-crop-picker
- CameraRoll / MediaLibrary
- 文件上传（FormData）
- Video 组件

---

### 需求 3.3：离线优先架构 ⭐⭐⭐⭐
**学习目标：**
- 网络状态监听
- 数据同步策略
- 数据库使用

**功能要求：**
1. 监听网络状态（在线/离线）
2. 离线时可继续浏览缓存数据
3. 离线时操作记录到队列
4. 恢复网络后自动同步
5. 使用 SQLite 或 Realm 数据库

**涉及知识点：**
- NetInfo 网络状态
- @react-native-community/netinfo
- AsyncStorage 队列管理
- SQLite / Realm Database
- 数据同步策略

---

## 🎯 第四阶段：生产级应用（实战）

### 需求 4.1：全局状态管理 ⭐⭐⭐⭐⭐
**学习目标：**
- Redux / Zustand / Jotai
- 状态持久化
- 中间件使用

**功能要求：**
1. 使用 Redux Toolkit 或 Zustand 重构状态
2. 用户信息全局共享
3. 主题配置全局管理
4. 购物车功能（模拟电商）
5. 状态持久化

**涉及知识点：**
- Redux Toolkit
- Zustand / Jotai
- Redux Persist
- Redux DevTools
- Slice 设计模式

---

### 需求 4.2：国际化与多语言 ⭐⭐⭐⭐
**学习目标：**
- i18n 国际化
- 动态切换语言
- 日期、货币格式化

**功能要求：**
1. 支持中英文切换
2. 语言设置持久化
3. 日期格式本地化
4. 数字、货币格式化
5. RTL（阿拉伯语）支持

**涉及知识点：**
- react-i18next
- i18n-js
- Intl API
- 动态语言包加载
- RTL 布局

---

### 需求 4.3：完整的电商 Demo ⭐⭐⭐⭐⭐
**学习目标：**
- 综合应用所有知识
- 真实项目经验
- 发布准备

**功能要求：**
1. 商品列表、搜索、筛选、排序
2. 商品详情、轮播图、规格选择
3. 购物车、收藏、订单管理
4. 支付集成（模拟）
5. 订单状态追踪
6. 用户评价与晒单
7. 推送通知
8. 分享功能
9. 埋点与统计

**涉及知识点：**
- 完整的路由架构
- 复杂的状态管理
- 支付 SDK 集成
- 分享 SDK
- 统计 SDK
- 错误监控（Sentry）
- Code Push 热更新
- 打包与发布

---

## 🚀 建议学习顺序

1. **第 1 周**：需求 1.1（Todo 功能）- 巩固基础
2. **第 2 周**：需求 1.2（搜索筛选）+ 1.3（个人中心）- 完善 UI
3. **第 3 周**：需求 2.1（动画效果）- 提升交互
4. **第 4 周**：需求 2.2（图表统计）- 数据可视化
5. **第 5 周**：需求 2.3（消息通知）- 原生能力
6. **第 6 周**：需求 3.1（性能优化）- 性能调优
7. **第 7-8 周**：需求 3.2 + 3.3 - 高级特性
8. **第 9-10 周**：需求 4.1 + 4.2 - 状态管理与国际化
9. **第 11-12 周**：需求 4.3 - 完整项目实战

---

## 💡 学习建议

1. **每完成一个需求，写一篇学习总结**
2. **遇到问题先查官方文档，再搜索解决方案**
3. **代码要注重规范和可维护性**
4. **多思考为什么这样设计，而不是只实现功能**
5. **适当阅读优秀开源项目的源码**

---

## 📖 推荐资源

- **官方文档**: https://reactnative.dev/
- **中文文档**: https://reactnative.cn/
- **Awesome RN**: https://github.com/jondot/awesome-react-native
- **RN Examples**: https://reactnative.dev/showcase

---

**准备好了吗？让我们从第一个需求开始！🚀**

