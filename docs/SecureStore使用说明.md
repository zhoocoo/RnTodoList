# SecureStore 使用说明

## 🔐 为什么使用 SecureStore？

根据 [React Navigation 官方文档](https://reactnavigation.org/docs/auth-flow)的建议：

> "The app loads some authentication state from **encrypted persistent storage** (for example, SecureStore)."

Token 是敏感信息，必须使用**加密存储**而不是普通存储。

## 📊 存储对比

| 特性 | AsyncStorage | SecureStore |
|------|-------------|-------------|
| **加密** | ❌ 未加密 | ✅ 系统级加密 |
| **iOS 实现** | UserDefaults | **Keychain** |
| **Android 实现** | SharedPreferences | **EncryptedSharedPreferences** |
| **安全性** | 低 | 高 |
| **适用场景** | 非敏感数据 | Token、密码等敏感数据 |
| **可被读取** | 其他应用可能读取 | 仅本应用可访问 |

## 💡 本项目的使用策略

```typescript
// ✅ 使用 SecureStore 存储 Token（敏感）
import * as SecureStore from 'expo-secure-store';

await SecureStore.setItemAsync('userToken', token);
const token = await SecureStore.getItemAsync('userToken');
await SecureStore.deleteItemAsync('userToken');

// ✅ 使用 AsyncStorage 存储用户信息（非敏感）
import AsyncStorage from '@react-native-async-storage/async-storage';

await AsyncStorage.setItem('userInfo', JSON.stringify(userInfo));
const userInfo = await AsyncStorage.getItem('userInfo');
await AsyncStorage.removeItem('userInfo');
```

## 🔑 什么应该用 SecureStore？

### ✅ 应该使用 SecureStore

- 🔐 **Authentication Token**（认证令牌）
- 🔑 **Access Token / Refresh Token**
- 🔒 **API Keys**（API 密钥）
- 🛡️ **Encryption Keys**（加密密钥）
- 📱 **生物识别相关数据**

### ❌ 不需要使用 SecureStore

- 👤 **用户名**（用户名本身不敏感）
- 📧 **邮箱地址**（公开信息）
- 🎨 **用户偏好设置**（主题、语言等）
- 📊 **缓存数据**
- 🗂️ **应用状态**

## 📝 我们的实现

### 文件位置：`src/utils/storage.ts`

```typescript
// Token 相关 - 使用 SecureStore
export const setToken = async (token: string): Promise<void> => {
  await SecureStore.setItemAsync('userToken', token);
};

export const getToken = async (): Promise<string | null> => {
  return await SecureStore.getItemAsync('userToken');
};

export const removeToken = async (): Promise<void> => {
  await SecureStore.deleteItemAsync('userToken');
};

// 用户信息相关 - 使用 AsyncStorage
export const setUserInfo = async (userInfo: UserInfo): Promise<void> => {
  await AsyncStorage.setItem('userInfo', JSON.stringify(userInfo));
};

export const getUserInfo = async (): Promise<UserInfo | null> => {
  const jsonValue = await AsyncStorage.getItem('userInfo');
  return jsonValue != null ? JSON.parse(jsonValue) : null;
};
```

## 🛡️ 安全优势

### iOS (Keychain)
- ✅ 硬件级加密
- ✅ 数据与设备绑定
- ✅ 支持生物识别保护
- ✅ iCloud 同步（可选）
- ✅ 即使设备被越狱，数据仍受保护

### Android (EncryptedSharedPreferences)
- ✅ AES-256 加密
- ✅ 自动密钥管理
- ✅ Android Keystore 系统
- ✅ 硬件支持的加密（部分设备）
- ✅ 防止数据导出

## ⚠️ 注意事项

### 1. API 差异

```typescript
// AsyncStorage 使用
await AsyncStorage.setItem(key, value);
await AsyncStorage.getItem(key);
await AsyncStorage.removeItem(key);

// SecureStore 使用（API 略有不同）
await SecureStore.setItemAsync(key, value);
await SecureStore.getItemAsync(key);
await SecureStore.deleteItemAsync(key); // 注意是 deleteItemAsync 而不是 removeItemAsync
```

### 2. 存储限制

- **SecureStore**: 每个 key 最多 **2048 字节**
- **AsyncStorage**: 几乎无限制

如果 token 过长，考虑：
```typescript
// 如果 token 超过 2048 字节，可以分段存储或压缩
if (token.length > 2048) {
  // 处理方案：
  // 1. 检查后端是否可以返回更短的 token
  // 2. 使用 JWT 而不是长字符串
  // 3. 联系后端优化 token 长度
}
```

### 3. 错误处理

```typescript
try {
  await SecureStore.setItemAsync('userToken', token);
} catch (error) {
  // 可能的错误：
  // - 设备不支持（极少见）
  // - 存储空间不足
  // - 数据过大
  console.error('存储失败:', error);
}
```

## 🔍 调试建议

### 查看存储的数据

```typescript
// 开发环境可以添加调试方法
export const debugTokenInfo = async () => {
  if (__DEV__) {
    const token = await getToken();
    console.log('Token 存在:', !!token);
    console.log('Token 长度:', token?.length);
    // 注意：不要在生产环境打印完整 token！
  }
};
```

### 测试存储

```typescript
// 测试 SecureStore 是否正常工作
const testSecureStore = async () => {
  const testKey = 'test_key';
  const testValue = 'test_value';
  
  await SecureStore.setItemAsync(testKey, testValue);
  const retrieved = await SecureStore.getItemAsync(testKey);
  await SecureStore.deleteItemAsync(testKey);
  
  console.log('SecureStore 测试:', retrieved === testValue ? '✅ 通过' : '❌ 失败');
};
```

## 📚 参考资源

- [React Navigation - Authentication flows](https://reactnavigation.org/docs/auth-flow)
- [Expo SecureStore 文档](https://docs.expo.dev/versions/latest/sdk/securestore/)
- [AsyncStorage 文档](https://react-native-async-storage.github.io/async-storage/)
- [iOS Keychain Services](https://developer.apple.com/documentation/security/keychain_services)
- [Android EncryptedSharedPreferences](https://developer.android.com/reference/androidx/security/crypto/EncryptedSharedPreferences)

## ✅ 总结

本项目完全符合 React Navigation 官方安全建议：

✅ Token 使用 **SecureStore 加密存储**
✅ 用户信息使用 **AsyncStorage 普通存储**
✅ 清晰的存储策略
✅ 完整的类型定义
✅ 生产级安全保护

这是一个**安全、规范、生产级**的实现！🎉

