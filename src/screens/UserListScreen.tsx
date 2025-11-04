import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { getUserList } from '../services/api';
import { removeToken } from '../utils/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

type UserListScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'UserList'>;

export default  function UserListScreen({ navigation }: { navigation: UserListScreenNavigationProp }) {
  const [userList, setUserList] = useState([]);
  const [loading, setLoading] = useState(true);
  AsyncStorage.getItem('loginUsername').then(value => {
    navigation.setOptions({
      title: `用户列表 - ${value}`,
    });
  });

  // 加载用户列表
  useEffect(() => {
    const fetchUserList = async () => {
      try {
        const data = await getUserList();
        setUserList(data);
      } catch (error) {
        Alert.alert('错误', '获取用户列表失败');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchUserList();
  }, []);

  // 退出登录
  const handleLogout = async () => {
    await removeToken();
    navigation.replace('Login');
  };

  // 渲染列表项
  const renderUserItem = ({ item }: { item: { id: number, name: string, email: string } }) => (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() => navigation.navigate('UserDetail', { userId: `${item.id}` })} // 跳转详情页，传参 userId
    >
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.email}>{item.email}</Text>
    </TouchableOpacity>
  );

  if (loading) {
    return <>
      <View style={styles.loading}><Text>加载中...</Text></View>
    </>;
  }

  return (
    <>
      <View style={styles.container}>
        {/* 顶部按钮区 */}
        <View style={styles.headerButtons}>
          <TouchableOpacity 
            style={[styles.headerBtn, styles.todoBtn]} 
            onPress={() => navigation.navigate('TodoList')}
          >
            <Text style={styles.headerBtnText}>📝 待办事项</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.headerBtn, styles.logoutBtn]} onPress={handleLogout}>
            <Text style={styles.headerBtnText}>退出登录</Text>
          </TouchableOpacity>
        </View>
        
        <FlatList
          data={userList}
          renderItem={renderUserItem}
          keyExtractor={(item) => item.id.toString()} // 列表项唯一 key
          style={styles.list}
          ItemSeparatorComponent={UserSeparator} // 列表分割线
        />
      </View>
    </>
  );
}

const UserSeparator = () => <View style={styles.separator} />;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerButtons: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerBtn: {
    flex: 1,
    padding: 12,
    alignItems: 'center',
  },
  todoBtn: {
    backgroundColor: '#2196F3',
  },
  logoutBtn: {
    backgroundColor: '#f44336',
  },
  headerBtnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  list: {
    padding: 16,
  },
  itemContainer: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  email: {
    fontSize: 14,
    color: '#666',
  },
  separator: {
    height: 12,
  },
});