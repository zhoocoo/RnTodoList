import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert, ScrollView } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/AppNavigator';
import { getUserDetail } from '../services/api';

type UserDetailScreenRouteProp = RouteProp<RootStackParamList, 'UserDetail'>;

export default function UserDetailScreen({ route }: { route: UserDetailScreenRouteProp }) {
  const { userId } = route.params; // 接收列表页传递的 userId
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // 加载用户详情
  useEffect(() => {
    const fetchUserDetail = async () => {
      try {
        const data = await getUserDetail(userId);
        setUser(data);
      } catch (error) {
        Alert.alert('错误', '获取用户详情失败');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchUserDetail();
  }, [userId]);

  if (loading) {
    return <View style={styles.loading}><Text>加载中...</Text></View>;
  }

  if (!user) {
    return <View style={styles.loading}><Text>用户不存在</Text></View>;
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.name}>{user?.name}</Text>
      <Text style={styles.username}>用户名：{user?.username}</Text>
      <Text style={styles.info}>邮箱：{user?.email}</Text>
      <Text style={styles.info}>电话：{user?.phone}</Text>
      <Text style={styles.info}>网站：{user?.website}</Text>
      <Text style={styles.info}>公司：{user?.company?.name}</Text>
      <Text style={styles.info}>地址：{user?.address?.street}, {user?.address?.city}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 24,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  username: {
    fontSize: 18,
    color: '#666',
    marginBottom: 16,
  },
  info: {
    fontSize: 16,
    marginBottom: 12,
    lineHeight: 24,
  },
});