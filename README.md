# 🚀 React Native 学习项目

一个完整的 React Native 学习项目，通过实战案例循序渐进地学习 RN 开发。

---

## 📱 项目功能

### ✅ 已完成功能

1. **用户认证**
   - 登录功能
   - Token 存储
   - 登录状态持久化

2. **用户管理**
   - 用户列表展示
   - 用户详情查看
   - 下拉刷新

3. **待办事项（Todo）** 🆕
   - 添加待办事项
   - 标记完成/未完成
   - 删除待办事项
   - 数据持久化存储
   - 统计信息展示

---

## 🛠️ 技术栈

- **框架**: React Native 0.82
- **语言**: TypeScript
- **导航**: React Navigation 6.x
- **状态管理**: React Hooks (useState, useEffect, useCallback)
- **网络请求**: Axios
- **本地存储**: AsyncStorage
- **UI**: React Native 原生组件

---

## 📦 安装依赖

```bash
# 安装 npm 依赖
npm install

# iOS 安装 CocoaPods 依赖
cd ios && pod install && cd ..
```

---

## 🚀 运行项目

```bash
# 启动 Metro Bundler
npm start

# 运行 iOS（需要 macOS 和 Xcode）
npm run ios

# 运行 Android（需要 Android Studio）
npm run android
```

---

## 📁 项目结构

```
RnPractice/
├── src/
│   ├── components/        # 公共组件
│   ├── navigation/        # 导航配置
│   │   └── AppNavigator.tsx
│   ├── screens/          # 页面组件
│   │   ├── LoginScreen.tsx
│   │   ├── UserListScreen.tsx
│   │   ├── UserDetailScreen.tsx
│   │   └── TodoListScreen.tsx  🆕
│   ├── services/         # API 服务
│   │   └── api.ts
│   └── utils/           # 工具函数
│       ├── storage.ts
│       └── todoStorage.ts  🆕
├── docs/                # 学习文档
│   └── 01-Todo功能学习指南.md
├── App.tsx              # 应用入口
├── LEARNING_PATH.md     # 完整学习路径
└── package.json
```

---

## 📚 学习路径

本项目设计了一个完整的学习路径，从基础到进阶，共 4 个阶段 12+ 个需求：

### 🎯 第一阶段：UI 组件与交互（当前）
- ✅ **需求 1.1**：Todo 待办事项功能 
- ⏳ **需求 1.2**：用户列表搜索与筛选
- ⏳ **需求 1.3**：个人中心页面

### 🎯 第二阶段：高级交互与动画
- ⏳ **需求 2.1**：添加动画效果
- ⏳ **需求 2.2**：图表统计页面
- ⏳ **需求 2.3**：消息通知功能

### 🎯 第三阶段：性能优化与原生集成
- ⏳ **需求 3.1**：性能优化实战
- ⏳ **需求 3.2**：相机与相册功能
- ⏳ **需求 3.3**：离线优先架构

### 🎯 第四阶段：生产级应用
- ⏳ **需求 4.1**：全局状态管理
- ⏳ **需求 4.2**：国际化与多语言
- ⏳ **需求 4.3**：完整的电商 Demo

详细内容请查看 [LEARNING_PATH.md](./LEARNING_PATH.md)

---

## 📖 学习文档

每个需求都配有详细的学习指南：

- [01-Todo功能学习指南](./docs/01-Todo功能学习指南.md) ✅

---

## 🎯 当前学习重点

### Todo 功能核心知识点：

1. **状态管理**
   - useState 的使用
   - 状态更新的最佳实践

2. **生命周期**
   - useEffect 的依赖管理
   - 副作用的清理

3. **列表渲染**
   - FlatList 的核心 API
   - 列表性能优化

4. **数据持久化**
   - AsyncStorage 的使用
   - JSON 序列化与反序列化

5. **用户交互**
   - 触摸事件处理
   - Alert 弹窗
   - 键盘管理

6. **TypeScript**
   - 接口定义
   - 类型安全

---

## 💡 使用提示

### 测试 Todo 功能：

1. 启动应用并登录（任意用户名密码）
2. 点击"📝 待办事项"按钮
3. 尝试以下操作：
   - 输入文本并点击"添加"
   - 点击待办项切换完成状态
   - 长按待办项删除
   - 关闭应用重新打开，数据依然存在

### 学习建议：

1. 📖 先阅读 `docs/01-Todo功能学习指南.md`
2. 🔍 仔细阅读代码注释，理解每行代码的作用
3. 🧪 尝试修改代码，观察效果变化
4. ✍️ 完成学习指南中的练习任务
5. 🤔 思考如何优化和改进

---

## 🐛 调试技巧

### 查看日志
```bash
# iOS 日志
npx react-native log-ios

# Android 日志
npx react-native log-android
```

### 开发者菜单
- iOS: `Cmd + D`
- Android: `Cmd + M` 或摇晃设备

### 常用调试工具
- React DevTools
- Flipper
- Chrome DevTools

---

## 📝 代码规范

本项目遵循以下规范：

- ✅ 使用 TypeScript 进行类型检查
- ✅ 函数和变量采用驼峰命名
- ✅ 组件使用 PascalCase 命名
- ✅ 文件名与组件名保持一致
- ✅ 合理使用注释说明复杂逻辑
- ✅ 遵循 ESLint 规则

---

## 🤝 学习交流

遇到问题？

1. 先查看学习文档
2. 查阅官方文档
3. 搜索相关问题
4. 思考解决方案
5. 实践验证想法

---

## 📚 推荐资源

### 官方文档
- [React Native 官方文档](https://reactnative.dev/)
- [React Native 中文文档](https://reactnative.cn/)
- [React 官方文档](https://react.dev/)

### 学习资源
- [Awesome React Native](https://github.com/jondot/awesome-react-native)
- [React Native Express](http://www.reactnativeexpress.com/)
- [React Native 示例](https://reactnative.dev/showcase)

### 组件库
- [React Native Elements](https://reactnativeelements.com/)
- [NativeBase](https://nativebase.io/)
- [React Native Paper](https://reactnativepaper.com/)

---

## 📄 许可

MIT License - 仅供学习使用

---

## 🎉 开始学习

准备好了吗？让我们开始 React Native 的学习之旅！

1. 确保项目能正常运行
2. 打开 `docs/01-Todo功能学习指南.md` 开始学习
3. 完成基础练习
4. 准备进入下一个需求

**Happy Coding! 🚀**
