// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 搜索标签切换功能
    const searchTabs = document.querySelectorAll('.search-tab');
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    
    if (searchTabs.length > 0) {
        searchTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                // 移除所有标签的active类
                searchTabs.forEach(t => t.classList.remove('active'));
                // 给当前标签添加active类
                this.classList.add('active');
                // 更新搜索框占位符
                const type = this.getAttribute('data-type');
                searchInput.placeholder = `${type}搜索`;
            });
        });
    }
    
    // 搜索功能
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', function() {
            const searchType = document.querySelector('.search-tab.active').getAttribute('data-type');
            const searchQuery = searchInput.value.trim();
            
            if (!searchQuery) {
                alert('请输入搜索内容');
                return;
            }
            
            // 根据搜索类型执行不同的搜索逻辑
            switch(searchType) {
                case '站内':
                    // 站内搜索逻辑，这里只是示例
                    alert(`站内搜索: ${searchQuery}`);
                    break;
                case 'DeepSeek':
                    window.open(`https://www.deepseek.com/search?q=${encodeURIComponent(searchQuery)}`, '_blank');
                    break;
                case '百度':
                    window.open(`https://www.baidu.com/s?wd=${encodeURIComponent(searchQuery)}`, '_blank');
                    break;
                case '搜狗':
                    window.open(`https://www.sogou.com/web?query=${encodeURIComponent(searchQuery)}`, '_blank');
                    break;
                case '360':
                    window.open(`https://www.so.com/s?q=${encodeURIComponent(searchQuery)}`, '_blank');
                    break;
                case 'Bing':
                    window.open(`https://www.bing.com/search?q=${encodeURIComponent(searchQuery)}`, '_blank');
                    break;
                case 'Google':
                    window.open(`https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`, '_blank');
                    break;
                default:
                    alert(`搜索类型: ${searchType}, 关键词: ${searchQuery}`);
            }
        });
        
        // 回车键搜索
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchBtn.click();
            }
        });
    }
    
    // 回到顶部按钮功能
    const backToTopBtn = document.getElementById('back-to-top');
    
    if (backToTopBtn) {
        // 监听滚动事件
        window.addEventListener('scroll', function() {
            // 当滚动超过300px时显示回到顶部按钮
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });
        
        // 点击回到顶部
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth' // 平滑滚动
            });
        });
    }
    
    // 二级标签切换功能
    const subTabs = document.querySelectorAll('.sub-tab');
    
    if (subTabs.length > 0) {
        subTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                // 移除所有标签的active类
                subTabs.forEach(t => t.classList.remove('active'));
                // 给当前标签添加active类
                this.classList.add('active');
                // 这里可以添加切换内容的逻辑
                // 例如：根据标签显示不同的工具卡片
                console.log('切换到标签:', this.textContent);
            });
        });
    }
    
    // 工具卡片点击事件
    const toolCards = document.querySelectorAll('.tool-card');
    
    if (toolCards.length > 0) {
        toolCards.forEach(card => {
            card.addEventListener('click', function() {
                const toolName = this.querySelector('.tool-name').textContent;
                // 这里可以添加跳转到工具详情页的逻辑
                alert(`点击了工具: ${toolName}`);
                // 例如：window.location.href = `tool.html?name=${encodeURIComponent(toolName)}`;
            });
        });
    }
    
    // 导航项激活状态设置
    const navItems = document.querySelectorAll('.nav-item');
    const currentUrl = window.location.pathname;
    
    if (navItems.length > 0) {
        navItems.forEach(item => {
            const itemUrl = item.getAttribute('href');
            if (currentUrl.includes(itemUrl)) {
                item.classList.add('active');
            }
        });
    }
    
    // 登录表单验证
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            if (!email || !password) {
                alert('请填写完整信息');
                return;
            }
            
            // 简单的邮箱格式验证
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('请输入有效的邮箱地址');
                return;
            }
            
            // 这里可以添加实际的登录逻辑
            alert(`登录成功: ${email}`);
            // 例如：window.location.href = 'index.html';
        });
    }
    
    // 注册表单验证
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('reg-email').value;
            const password = document.getElementById('reg-password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            
            if (!email || !password || !confirmPassword) {
                alert('请填写完整信息');
                return;
            }
            
            // 简单的邮箱格式验证
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('请输入有效的邮箱地址');
                return;
            }
            
            // 密码长度验证
            if (password.length < 6) {
                alert('密码长度不能少于6位');
                return;
            }
            
            // 密码一致性验证
            if (password !== confirmPassword) {
                alert('两次输入的密码不一致');
                return;
            }
            
            // 这里可以添加实际的注册逻辑
            alert(`注册成功: ${email}`);
            // 例如：window.location.href = 'login.html';
        });
    }
    
    // 编辑按钮点击事件
    const editBtns = document.querySelectorAll('.edit-btn');
    if (editBtns.length > 0) {
        editBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                alert('编辑功能开发中...');
            });
        });
    }
});