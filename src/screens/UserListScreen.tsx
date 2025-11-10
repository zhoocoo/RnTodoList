import React, { useState, useEffect, useLayoutEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { type RootStackParamList } from '../navigation/Index';
import { getUserList } from '../services/api';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../contexts/AuthContext';

type UserListScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'UserList'>;

export default function UserListScreen() {
  const navigation = useNavigation<UserListScreenNavigationProp>();
  const { state, signOut } = useAuth();
  const [userList, setUserList] = useState([]);
  const [loading, setLoading] = useState(true);

  // 退出登录
  const handleLogout = React.useCallback(() => {
    Alert.alert(
      '确认退出',
      '确定要退出登录吗？',
      [
        {
          text: '取消',
          style: 'cancel',
        },
        {
          text: '退出',
          style: 'destructive',
          onPress: async () => {
            try {
              await signOut();
              // AuthContext 会自动更新状态，AppNavigator 会自动切换到登录页
            } catch (error) {
              Alert.alert('错误', '退出登录失败');
              console.error('退出登录失败：', error);
            }
          },
        },
      ],
      { cancelable: true }
    );
  }, [signOut]);

  // 渲染导航栏右侧退出按钮
  const renderHeaderRight = React.useCallback(
    () => (
      <TouchableOpacity
        style={styles.headerLogoutBtn}
        onPress={handleLogout}
        activeOpacity={0.7}
      >
        <Text style={styles.headerLogoutText}>退出</Text>
      </TouchableOpacity>
    ),
    [handleLogout]
  );

  // 设置导航栏右侧按钮
  useLayoutEffect(() => {
    navigation.setOptions({
      title: `用户列表`,
      headerRight: renderHeaderRight,
    });
  }, [navigation, renderHeaderRight]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      console.log('UserListScreen 获得焦点');
    });
    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    return navigation.addListener('blur', () => {
      console.log('UserListScreen 失去焦点');
    });
  }, [navigation]);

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

  // 渲染列表项
  const renderUserItem = ({ item }: { item: { id: number, name: string, email: string } }) => (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() => navigation.navigate('UserDetail', { userId: `${item.id}` })} // 跳转详情页，传参 userId
      activeOpacity={0.7}
    >
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.email}>{item.email}</Text>
    </TouchableOpacity>
  );

  // 渲染顶部用户信息卡片
  const renderHeader = () => (
    <View style={styles.userInfoCard}>
      <View style={styles.userAvatar}>
        <Text style={styles.avatarText}>
          {state.userInfo?.username?.charAt(0).toUpperCase() || '?'}
        </Text>
      </View>
      <View style={styles.userInfo}>
        <Text style={styles.welcomeText}>欢迎回来！</Text>
        <Text style={styles.usernameText}>{state.userInfo?.username || '未知用户'}</Text>
        {state.userInfo?.email && (
          <Text style={styles.userEmail}>{state.userInfo.email}</Text>
        )}
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loading}>
        <Text>加载中...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={userList}
        renderItem={renderUserItem}
        keyExtractor={(item) => item.id.toString()}
        style={styles.list}
        ListHeaderComponent={renderHeader}
        ItemSeparatorComponent={UserSeparator}
        showsVerticalScrollIndicator={false}
      />
    </View>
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
  headerLogoutBtn: {
    marginRight: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#f44336',
    borderRadius: 6,
  },
  headerLogoutText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  list: {
    flex: 1,
  },
  userInfoCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 20,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 12,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  userAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
  },
  userInfo: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  usernameText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#999',
  },
  itemContainer: {
    backgroundColor: 'white',
    padding: 16,
    marginHorizontal: 16,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  email: {
    fontSize: 14,
    color: '#666',
  },
  separator: {
    height: 12,
  },
});