# React Hooks 深度学习：useCallback 从基础到面试
## 一、useCallback 核心原理与基础使用
### 1. 什么是 useCallback？
`useCallback` 是 React 提供的性能优化 Hooks，用于**缓存函数引用**，避免组件重渲染时重复创建相同逻辑的函数，从而减少不必要的子组件重渲染（配合 `React.memo` 使用）或依赖项变化导致的副作用重复执行。

### 2. 核心语法
```jsx
const memoizedCallback = useCallback(
  (参数) => {
    // 函数逻辑
  },
  [依赖项数组], // 只有依赖项变化时，才会重新创建函数
);
```

### 3. 为什么需要 useCallback？
React 组件重渲染时，函数组件内部的普通函数会**重新创建**（即使逻辑完全相同，引用也会变化）。这会导致：
- 若该函数作为 props 传递给子组件，子组件即使通过 `React.memo` 浅比较优化，也会因 props 引用变化而**不必要重渲染**；
- 若该函数作为 `useEffect` 的依赖项，会导致副作用**重复执行**。

### 4. 基础 Demo：避免子组件重复渲染
```jsx
import React, { useState, useCallback, memo } from 'react';

// 子组件：通过 React.memo 浅比较 props，避免不必要重渲染
const Child = memo(({ onClick, name }) => {
  console.log(`Child ${name} 渲染了`);
  return <button onClick={onClick}>{name} 按钮</button>;
});

const Parent = () => {
  const [count, setCount] = useState(0);

  // 普通函数：Parent 重渲染时会重新创建，导致 Child 即使 memo 也重渲染
  const normalClick = () => {
    console.log('普通函数点击');
  };

  // useCallback 缓存函数：只有依赖项变化时才重新创建
  const memoizedClick = useCallback(() => {
    console.log('缓存函数点击');
  }, []); // 依赖项为空，仅初始化时创建一次

  return (
    <div>
      <p>count: {count}</p>
      <button onClick={() => setCount(count + 1)}>修改 count（触发 Parent 重渲染）</button>
      <Child onClick={normalClick} name="普通函数" />
      <Child onClick={memoizedClick} name="缓存函数" />
    </div>
  );
};

export default Parent;
```
**运行结果**：
- 点击“修改 count”按钮，Parent 重渲染；
- 普通函数 Child 会重复打印“渲染了”，缓存函数 Child 仅初始化时打印一次。

## 二、useCallback 关键细节与最佳实践
### 1. 依赖项数组的正确使用
- 依赖项必须包含函数内部使用的**所有外部变量**（props、state、组件内定义的变量/函数），否则会导致“闭包陷阱”（使用旧的变量值）；
- 依赖项为空数组 `[]`：函数仅初始化时创建一次，后续组件重渲染不会更新；
- 依赖项变化时，会重新创建函数并更新缓存。

**反例（闭包陷阱）**：
```jsx
const [count, setCount] = useState(0);

// 错误：函数内部使用了 count，但未加入依赖项
const badCallback = useCallback(() => {
  console.log('count:', count); // 始终打印初始值 0，因为函数未更新
}, []);

// 正确：依赖项包含 count
const goodCallback = useCallback(() => {
  console.log('count:', count); // 依赖项变化时，函数更新，打印最新值
}, [count]);
```

### 2. 与 React.memo/useMemo 的配合使用
`useCallback` 本身不会直接优化性能，需配合以下场景才能发挥作用：
- 子组件通过 `React.memo` 优化，且接收的 props 包含函数；
- 函数作为 `useEffect`/`useMemo` 的依赖项，避免副作用/缓存值重复执行。

**不必要的使用场景（反而浪费性能）**：
- 函数仅在当前组件内部使用，且不作为任何 Hooks 的依赖项；
- 子组件未做任何优化（即使传递普通函数，重渲染开销也可忽略）。

### 3. 传递参数的正确方式
`useCallback` 缓存的函数可以接收参数，且参数不会影响缓存（缓存仅依赖依赖项数组）：
```jsx
const [count, setCount] = useState(0);

// 缓存函数接收参数，依赖项为 count
const handleClick = useCallback((num) => {
  setCount(count + num);
}, [count]);

// 调用时传递参数，不会触发函数重新创建
return <button onClick={() => handleClick(2)}>count +2</button>;
```

### 4. 与 useMemo 的区别
| 特性                | useCallback                  | useMemo                      |
|---------------------|------------------------------|------------------------------|
| 作用                | 缓存**函数引用**             | 缓存**计算结果**             |
| 返回值              | 缓存的函数                   | 缓存的计算值                 |
| 适用场景            | 避免函数重复创建（传子组件/依赖项） | 避免复杂计算重复执行         |
| 语法                | `useCallback(函数, 依赖项)`  | `useMemo(计算函数, 依赖项)`  |

**一句话总结**：`useCallback(fn, deps)` 等价于 `useMemo(() => fn, deps)`。

## 三、经典面试题
### 1. 说说 useCallback 的作用和使用场景？
**参考答案**：
- 作用：缓存函数引用，避免组件重渲染时重复创建相同逻辑的函数，减少不必要的子组件重渲染或副作用重复执行；
- 核心场景：
  1. 函数作为 props 传递给被 `React.memo` 优化的子组件，避免子组件不必要重渲染；
  2. 函数作为 `useEffect`/`useMemo` 的依赖项，避免依赖项频繁变化导致的逻辑重复执行；
- 注意：不可滥用，仅在上述场景使用，否则会因缓存逻辑增加内存开销。

### 2. useCallback 为什么需要依赖项数组？不写依赖项会怎么样？
**参考答案**：
- 原因：`useCallback` 缓存的函数可能引用组件内的外部变量（props、state 等），依赖项数组用于告诉 React：“只有这些变量变化时，才需要重新创建函数”，避免闭包陷阱；
- 不写依赖项（ESLint 会报错）：
  - 若函数内部未使用任何外部变量，等价于依赖项为空数组 `[]`，函数仅初始化一次；
  - 若函数内部使用了外部变量，会导致闭包陷阱（函数始终引用初始时刻的变量值，无法获取最新值）；
- 正确做法：严格遵循 ESLint 规则，将函数内部使用的所有外部变量加入依赖项数组。

### 3. 以下代码中，Child 组件会重复渲染吗？为什么？如何优化？
```jsx
import React, { useState, memo } from 'react';

const Child = memo(({ onAdd }) => {
  console.log('Child 渲染');
  return <button onClick={onAdd}>+1</button>;
});

const Parent = () => {
  const [count, setCount] = useState(0);

  const handleAdd = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <p>count: {count}</p>
      <Child onAdd={handleAdd} />
    </div>
  );
};
```
**参考答案**：
- 会重复渲染；
- 原因：Parent 组件重渲染时，`handleAdd` 函数会重新创建（引用变化），即使 Child 用了 `memo` 浅比较，也会认为 props 变化，从而触发重渲染；
- 优化方案：用 `useCallback` 缓存 `handleAdd` 函数，并添加正确的依赖项：
```jsx
const handleAdd = useCallback(() => {
  setCount(count + 1);
}, [count]);
```
- 进一步优化（可选）：使用函数式更新避免依赖 count，减少函数重新创建次数：
```jsx
const handleAdd = useCallback(() => {
  setCount(prev => prev + 1); // 函数式更新，依赖项为空
}, []);
```

### 4. useCallback 和 useMemo 的区别是什么？
**参考答案**：
- 核心区别：作用对象不同——`useCallback` 缓存函数引用，`useMemo` 缓存计算结果；
- 适用场景不同：
  - `useCallback` 用于函数需要被缓存的场景（传子组件、作为 Hooks 依赖项）；
  - `useMemo` 用于复杂计算（如循环、递归、大数据处理），避免重复执行；
- 语法关联：`useCallback(fn, deps)` 等价于 `useMemo(() => fn, deps)`，本质都是基于依赖项的缓存机制。

### 5. 滥用 useCallback 会有什么问题？
**参考答案**：
- 增加内存开销：`useCallback` 会缓存函数引用，需要额外的内存存储缓存；
- 增加代码复杂度：需手动维护依赖项数组，容易遗漏导致闭包陷阱；
- 无性能收益：若函数仅在当前组件内部使用，且不作为任何 Hooks 的依赖项，使用 `useCallback` 不会带来任何性能优化，反而多了一层缓存逻辑。

## 四、进阶 Demo：复杂场景应用
### 场景：列表项删除（避免列表项重复渲染）
```jsx
import React, { useState, useCallback, memo } from 'react';

// 列表项组件：用 memo 优化，避免不必要重渲染
const TodoItem = memo(({ todo, onDelete }) => {
  console.log(`TodoItem ${todo.id} 渲染`);
  return (
    <div>
      <span>{todo.text}</span>
      <button onClick={() => onDelete(todo.id)}>删除</button>
    </div>
  );
});

const TodoList = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: '学习 useCallback' },
    { id: 2, text: '准备面试' },
    { id: 3, text: '总结最佳实践' },
  ]);

  // 缓存删除函数：使用函数式更新，依赖项为空
  const handleDelete = useCallback((id) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  }, []); // 无依赖项，仅创建一次

  return (
    <div>
      <h3>待办列表</h3>
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} onDelete={handleDelete} />
      ))}
    </div>
  );
};

export default TodoList;
```
**优化点**：
- `handleDelete` 用 `useCallback` 缓存，依赖项为空（函数式更新不依赖外部变量）；
- `TodoItem` 用 `memo` 优化，即使父组件因删除项重渲染，未被删除的 `TodoItem` 不会重复渲染。

## 五、总结
1. **核心价值**：`useCallback` 的核心是“缓存函数引用”，解决的是“函数重复创建导致的衍生问题”（子组件重渲染、副作用重复执行）；
2. **使用原则**：“需要时才用”，仅在函数作为 `memo` 子组件的 props 或 Hooks 依赖项时使用；
3. **避坑关键**：
   - 依赖项数组必须包含函数内部使用的所有外部变量；
   - 优先使用函数式更新（`setState(prev => ...)`）减少依赖项；
   - 不与未优化的子组件配合使用（浪费性能）。

掌握 `useCallback` 后，可进一步学习 `useMemo`、`useEffect` 等 Hooks，它们共同构成了 React 函数组件的性能优化核心。