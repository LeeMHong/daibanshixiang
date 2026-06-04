# 待办事项管理应用

一个基于 Express + React 的全栈待办事项管理应用。

## 技术栈

- **前端**: React 18 + Vite
- **后端**: Express.js
- **数据存储**: JSON 文件

## 项目结构

```
todo-app/
├── client/          # React 前端
│   └── src/
│       ├── components/   # UI 组件
│       └── api/          # API 请求封装
├── server/          # Express 后端
│   ├── routes/      # 路由定义
│   └── data/        # 数据存储
└── package.json     # 根配置（concurrently 启动前后端）
```

## 快速开始

### 安装依赖

```bash
npm run install:all
```

### 启动开发环境

```bash
npm start
```

启动后：
- 前端：http://localhost:5173
- 后端 API：http://localhost:3001

## API 接口

| 方法   | 路径             | 说明         |
|--------|------------------|--------------|
| GET    | /api/todos       | 获取所有待办 |
| POST   | /api/todos       | 新建待办     |
| PUT    | /api/todos/:id   | 更新待办     |
| DELETE | /api/todos/:id   | 删除待办     |
