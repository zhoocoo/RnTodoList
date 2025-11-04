import axios from 'axios';

// 模拟登录接口
export const login = async (username: string, password: string) => {
  // 真实接口替换为你的后端地址
  await axios.post('https://jsonplaceholder.typicode.com/posts', {
    username,
    password,
  });
  // 模拟返回 token（真实项目从接口响应中提取）
  return { token: 'fake-token-' + Date.now(), username };
};

// 模拟获取用户列表接口
export const getUserList = async () => {
  const res = await axios.get('https://jsonplaceholder.typicode.com/users');
  return res.data; // 返回用户列表数据
};

// 模拟获取用户详情接口
export const getUserDetail = async (userId: string) => {
  const res = await axios.get(`https://jsonplaceholder.typicode.com/users/${userId}`);
  return res.data;
};