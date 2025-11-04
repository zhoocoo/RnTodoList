import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { login } from '../services/api';
import { setToken } from '../utils/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

type UserListScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'UserList'>;

export default function LoginScreen() {
  const navigation = useNavigation<UserListScreenNavigationProp>();
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // 登录逻辑
  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert('错误', '请输入用户名和密码');
      return;
    }

    setLoading(true);
    try {
      const { token, username: loginUsername } = await login(username, password);
      await setToken(token); // 存储 token
      await AsyncStorage.setItem('loginUsername', loginUsername);
      navigation.replace('Home', { username }); // 使用 replace，登录后无法返回登录页
    } catch (error) {
      Alert.alert('登录失败', '用户名或密码错误');
      console.error('登录失败：', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>用户登录</Text>
      
      <TextInput
        style={styles.input}
        placeholder="请输入用户名"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />
      
      <TextInput
        style={styles.input}
        placeholder="请输入密码"
        value={password}
        onChangeText={setPassword}
        secureTextEntry // 密码隐藏
        autoCapitalize="none"
      />
      
      <TouchableOpacity
        style={styles.loginBtn}
        onPress={handleLogin}
        disabled={loading}
      >
        <Text style={styles.btnText}>{loading ? '登录中...' : '登录'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 40,
  },
  input: {
    backgroundColor: 'white',
    height: 50,
    borderRadius: 8,
    paddingHorizontal: 16,
    marginBottom: 16,
    fontSize: 16,
  },
  loginBtn: {
    backgroundColor: '#2196F3',
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  btnText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '500',
  },
});