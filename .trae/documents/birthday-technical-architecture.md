## 1. 架构设计

```mermaid
graph TD
  A[用户浏览器] --> B[React前端应用]
  B --> C[本地存储]
  
  subgraph "前端层"
    B
  end
  
  subgraph "数据层"
    C
  end
```

## 2. 技术栈
- 前端：React@18 + Tailwind CSS@3 + Vite
- 初始化工具：vite-init
- 后端：无（使用浏览器本地存储）
- 数据存储：浏览器LocalStorage

## 3. 路由定义
| 路由 | 用途 |
|------|------|
| / | 首页，显示生日列表 |
| /add | 添加生日页面 |
| /edit/:id | 编辑生日页面 |
| /detail/:id | 生日详情页面 |

## 4. 数据模型

### 4.1 数据模型定义
```mermaid
erDiagram
  BIRTHDAY {
    string id PK
    string name
    string birthDate
    string createdAt
  }
```

### 4.2 数据结构
生日记录对象：
```typescript
interface Birthday {
  id: string;          // 唯一标识符
  name: string;        // 姓名
  birthDate: string;   // 生日日期 (YYYY-MM-DD格式)
  createdAt: string;   // 创建时间
}
```

LocalStorage键值对：
- 键：'birthdays'
- 值：Birthday[] 数组的JSON字符串

## 5. 核心算法
生日倒计时计算逻辑：
1. 获取当前日期
2. 获取今年的生日日期
3. 如果今年生日已过，计算到明年生日的天数
4. 如果今年生日未过，计算到今年生日的天数
5. 返回剩余天数

## 6. 组件结构
- App：主应用组件
- BirthdayList：生日列表组件
- BirthdayCard：生日卡片组件
- AddBirthday：添加生日表单组件
- EditBirthday：编辑生日表单组件
- BirthdayDetail：生日详情组件
- Countdown：倒计时显示组件

## 7. 工具函数
- `calculateDaysUntilBirthday(birthDate: string): number`：计算倒计时天数
- `formatDate(date: string): string`：格式化日期显示
- `generateId(): string`：生成唯一ID
- `loadBirthdays(): Birthday[]`：从LocalStorage加载数据
- `saveBirthdays(birthdays: Birthday[]): void`：保存数据到LocalStorage