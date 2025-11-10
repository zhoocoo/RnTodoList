# Expo 模块 Android 配置指南

## 🐛 问题描述

在使用 `expo-secure-store` 后，Android 构建失败：

```
Could not compile build file '/Users/mac/work/practice/RN/RnPractice/node_modules/expo/android/build.gradle'.
> startup failed:
  unable to resolve class expo.modules.plugin.gradle.ExpoModuleExtension
```

## 🔍 根本原因

使用了 Expo 模块（如 `expo-secure-store`），但 Android 端缺少必要的 Expo 模块配置。

## ✅ 解决方案

### 1️⃣ 安装 expo-modules-core

```bash
npm install expo-modules-core
```

### 2️⃣ 修改 android/settings.gradle

添加 Expo 模块自动链接配置：

```gradle
pluginManagement { includeBuild("../node_modules/@react-native/gradle-plugin") }
plugins { id("com.facebook.react.settings") }
extensions.configure(com.facebook.react.ReactSettingsExtension){ ex -> ex.autolinkLibrariesFromCommand() }

// 添加 Expo 模块支持
apply from: new File(["node", "--print", "require.resolve('expo/package.json')"].execute(null, rootDir).text.trim(), "../scripts/autolinking.gradle")
useExpoModules()

rootProject.name = 'RnPractice'
include ':app'
includeBuild('../node_modules/@react-native/gradle-plugin')
```

### 3️⃣ 修改 MainApplication.kt

添加 Expo 生命周期处理：

```kotlin
package com.rnpractice

import android.app.Application
import com.facebook.react.PackageList
import com.facebook.react.ReactApplication
import com.facebook.react.ReactHost
import com.facebook.react.ReactNativeApplicationEntryPoint.loadReactNative
import com.facebook.react.defaults.DefaultReactHost.getDefaultReactHost
import expo.modules.ApplicationLifecycleDispatcher

class MainApplication : Application(), ReactApplication {

  override val reactHost: ReactHost by lazy {
    getDefaultReactHost(
      context = applicationContext,
      packageList =
        PackageList(this).packages.apply {
          // Packages that cannot be autolinked yet can be added manually here
        },
    )
  }

  override fun onCreate() {
    super.onCreate()
    ApplicationLifecycleDispatcher.onApplicationCreate(this)  // ⭐ 添加这行
    loadReactNative(this)
  }
}
```

### 4️⃣ 修改 MainActivity.kt

添加 Expo 的 ActivityDelegate 包装：

```kotlin
package com.rnpractice

import android.os.Bundle
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate
import expo.modules.ReactActivityDelegateWrapper

class MainActivity : ReactActivity() {

  override fun getMainComponentName(): String = "RnPractice"

  override fun createReactActivityDelegate(): ReactActivityDelegate =
      ReactActivityDelegateWrapper(  // ⭐ 使用 Expo 的包装类
        this, 
        DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled)
      )

  override fun onCreate(savedInstanceState: Bundle?) {
    // Set the theme to AppTheme BEFORE onCreate
    // This is required for expo-splash-screen
    setTheme(R.style.AppTheme)
    super.onCreate(savedInstanceState)
  }
}
```

## 📦 自动链接的 Expo 模块

配置完成后，以下 Expo 模块会自动链接：

```
Using expo modules
  - expo-asset (12.0.9)
  - expo-constants (18.0.10)
  - expo-file-system (19.0.17)
  - expo-font (14.0.9)
  - expo-keep-awake (15.0.7)
  - expo-modules-core (3.0.24)
  - expo-secure-store (15.0.7)  ⭐ 我们需要的模块
```

## 🎯 验证配置

构建成功标志：

```bash
> Task :app:installDebug
Installing APK 'app-debug.apk' on 'Device' for :app:debug
Installed on 1 device.

BUILD SUCCESSFUL in 15m 56s
340 actionable tasks: 329 executed, 11 up-to-date
```

## 📝 注意事项

### 1. **Expo 模块依赖**

任何以 `expo-` 开头的模块都需要这个配置：
- ✅ expo-secure-store
- ✅ expo-location
- ✅ expo-camera
- ✅ expo-image-picker
- 等等...

### 2. **配置文件修改顺序**

必须按顺序修改：
1. `settings.gradle` - 添加模块自动链接
2. `MainApplication.kt` - 添加应用生命周期
3. `MainActivity.kt` - 添加 Activity 包装

### 3. **清理缓存（如果需要）**

如果修改后仍有问题：

```bash
cd android
./gradlew clean
cd ..
npm run android
```

### 4. **iOS 配置**

iOS 通常通过 CocoaPods 自动配置，但需要：

```bash
cd ios
pod install
cd ..
```

## 🔗 相关文档

- [Expo Modules API](https://docs.expo.dev/modules/overview/)
- [Installing Expo modules](https://docs.expo.dev/bare/installing-expo-modules/)
- [expo-secure-store](https://docs.expo.dev/versions/latest/sdk/securestore/)

## ✅ 总结

这次配置完成后：

✅ **expo-secure-store** 可以正常使用
✅ Token 使用 SecureStore 加密存储（iOS Keychain / Android EncryptedSharedPreferences）
✅ 符合 React Navigation 官方安全建议
✅ Android 构建成功
✅ 所有 Expo 模块自动链接

现在你的项目可以安全地使用 Expo 模块了！🎉

