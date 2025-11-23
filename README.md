<<<<<<< HEAD
# 打地鼠游戏 - 部署指南

这是一个纯静态网站（HTML + CSS + JavaScript），可以部署到多种平台。

## 项目文件

- `index.html` - 主页面
- `style.css` - 样式文件
- `game.js` - 游戏逻辑
- `rabbit.jpg` - 兔子图片

## 部署方案

### 方案一：GitHub Pages（推荐，免费）

**步骤：**

1. **创建 GitHub 仓库**
   - 访问 [GitHub](https://github.com)
   - 点击右上角 "+" → "New repository"
   - 输入仓库名称（如 `hit-rabbit-game`）
   - 选择 Public（公开）
   - 点击 "Create repository"

2. **上传代码到 GitHub**
   ```bash
   # 在项目目录下执行
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/你的用户名/hit-rabbit-game.git
   git push -u origin main
   ```

3. **启用 GitHub Pages**
   - 进入仓库页面
   - 点击 "Settings"（设置）
   - 左侧菜单找到 "Pages"
   - 在 "Source" 下选择 "Deploy from a branch"
   - Branch 选择 "main"，文件夹选择 "/ (root)"
   - 点击 "Save"

4. **访问网站**
   - 等待几分钟后，访问：`https://你的用户名.github.io/hit-rabbit-game/`

---

### 方案二：Netlify（推荐，免费，最简单）

**步骤：**

1. **访问 Netlify**
   - 访问 [Netlify](https://www.netlify.com)
   - 使用 GitHub 账号登录（或注册新账号）

2. **部署方式 A：拖拽部署（最简单）**
   - 登录后，直接将整个项目文件夹拖拽到 Netlify 的部署区域
   - 等待部署完成
   - 获得一个免费的 `.netlify.app` 域名

3. **部署方式 B：GitHub 连接部署**
   - 点击 "Add new site" → "Import an existing project"
   - 选择 "Deploy with GitHub"
   - 授权并选择你的仓库
   - 点击 "Deploy site"
   - 每次推送代码到 GitHub 会自动重新部署

---

### 方案三：Vercel（推荐，免费）

**步骤：**

1. **访问 Vercel**
   - 访问 [Vercel](https://vercel.com)
   - 使用 GitHub 账号登录

2. **导入项目**
   - 点击 "Add New Project"
   - 导入你的 GitHub 仓库
   - 点击 "Deploy"
   - 获得一个免费的 `.vercel.app` 域名

---

### 方案四：使用 Python 简单服务器（本地测试）

**步骤：**

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

然后访问：`http://localhost:8000`

---

### 方案五：使用 Node.js 服务器（生产环境）

**步骤：**

1. **安装 Node.js 和 npm**

2. **安装 http-server**
   ```bash
   npm install -g http-server
   ```

3. **启动服务器**
   ```bash
   cd HitRabbitGame
   http-server -p 8080
   ```

4. **访问**
   - 访问：`http://localhost:8080`

---

### 方案六：传统 Web 服务器（Nginx/Apache）

#### Nginx 配置示例

1. **安装 Nginx**
   ```bash
   # Ubuntu/Debian
   sudo apt-get install nginx
   
   # CentOS/RHEL
   sudo yum install nginx
   ```

2. **复制文件到服务器目录**
   ```bash
   sudo cp -r HitRabbitGame/* /var/www/html/
   ```

3. **配置 Nginx**（如果需要）
   编辑 `/etc/nginx/sites-available/default`：
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       root /var/www/html;
       index index.html;
       
       location / {
           try_files $uri $uri/ =404;
       }
   }
   ```

4. **重启 Nginx**
   ```bash
   sudo systemctl restart nginx
   ```

#### Apache 配置示例

1. **安装 Apache**
   ```bash
   # Ubuntu/Debian
   sudo apt-get install apache2
   
   # CentOS/RHEL
   sudo yum install httpd
   ```

2. **复制文件**
   ```bash
   sudo cp -r HitRabbitGame/* /var/www/html/
   ```

3. **启动 Apache**
   ```bash
   sudo systemctl start apache2  # Ubuntu/Debian
   sudo systemctl start httpd    # CentOS/RHEL
   ```

---

## 注意事项

1. **确保所有文件都在同一目录**
   - `index.html`
   - `style.css`
   - `game.js`
   - `rabbit.jpg`

2. **文件路径**
   - 确保所有文件路径使用相对路径（已正确配置）

3. **HTTPS**
   - GitHub Pages、Netlify、Vercel 都自动提供 HTTPS
   - 生产环境建议使用 HTTPS

4. **移动端适配**
   - 游戏已适配移动端，可直接在手机上访问

---

## 推荐方案

- **个人项目/学习用途**：GitHub Pages（免费、简单）
- **快速部署**：Netlify 拖拽部署（最快）
- **需要 CI/CD**：Netlify 或 Vercel（自动部署）
- **企业/生产环境**：Nginx 或 Apache

---

## 常见问题

**Q: 部署后图片不显示？**
A: 检查 `rabbit.jpg` 文件是否已上传，路径是否正确。

**Q: 样式不生效？**
A: 检查 `style.css` 文件路径，确保在 `index.html` 中正确引用。

**Q: 游戏无法运行？**
A: 打开浏览器控制台（F12）查看错误信息，检查 `game.js` 是否正确加载。

=======
# HitRabbitAI
>>>>>>> a1007bf784812182b4865daab513046ab1dc2c94
