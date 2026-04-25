document.addEventListener('DOMContentLoaded', function() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    let currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

    const loginLink = document.getElementById('loginLink');
    const registerLink = document.getElementById('registerLink');
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    const closeLogin = document.getElementById('closeLogin');
    const closeRegister = document.getElementById('closeRegister');
    const toRegister = document.getElementById('toRegister');
    const toLogin = document.getElementById('toLogin');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const searchResults = document.getElementById('searchResults');

    const csToggle = document.getElementById('csToggle');
    const csContent = document.getElementById('csContent');
    const csClose = document.getElementById('csClose');
    const csMessages = document.getElementById('csMessages');
    const csInput = document.getElementById('csInput');
    const csSend = document.getElementById('csSend');

    const productData = [
        { id: 1, name: '联想笔记本 IdeaPad 5', category: '笔记本', price: '¥5,999', image: 'images/1.jpg' },
        { id: 2, name: 'ThinkPad X1 Carbon', category: '商务本', price: '¥12,999', image: 'images/2.jpg' },
        { id: 3, name: '联想台式机 IdeaCentre', category: '台式机', price: '¥4,599', image: 'images/3.jpg' },
        { id: 4, name: 'ThinkPad T490', category: '商务本', price: '¥8,999', image: 'images/4.jpg' },
        { id: 5, name: '联想智能电视 55寸', category: '智能电视', price: '¥3,999', image: 'images/5.jpg' },
        { id: 6, name: '联想手机 Z6 Pro', category: '手机', price: '¥2,999', image: 'images/6.jpg' },
        { id: 7, name: '联想打印机 LJ2206', category: '打印机', price: '¥899', image: 'images/7.jpg' },
        { id: 8, name: 'ThinkServer RD550', category: '服务器', price: '¥25,999', image: 'images/8.jpg' },
        { id: 9, name: '联想平板 Yoga Tab', category: '平板', price: '¥2,299', image: 'images/0.jpg' }
    ];

    function updateHeaderUI() {
        if (currentUser) {
            loginLink.parentElement.innerHTML = `
                <div class="logged-user active">
                    <div class="avatar">${currentUser.username.charAt(0).toUpperCase()}</div>
                    <span class="username">${currentUser.username}</span>
                    <span class="logout" id="logoutBtn">退出</span>
                </div>
            `;
            document.getElementById('logoutBtn').addEventListener('click', logout);
        }
    }

    function login(username, password) {
        const user = users.find(u => u.username === username && u.password === password);
        if (user) {
            currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            closeModal(loginModal);
            updateHeaderUI();
            return true;
        }
        return false;
    }

    function register(username, email, password) {
        if (users.some(u => u.username === username)) {
            alert('用户名已存在');
            return false;
        }
        if (users.some(u => u.email === email)) {
            alert('邮箱已被注册');
            return false;
        }
        const newUser = { username, email, password };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        currentUser = newUser;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        closeModal(registerModal);
        updateHeaderUI();
        return true;
    }

    function logout() {
        currentUser = null;
        localStorage.removeItem('currentUser');
        location.reload();
    }

    function openModal(modal) {
        modal.classList.add('active');
    }

    function closeModal(modal) {
        modal.classList.remove('active');
    }

    loginLink.addEventListener('click', function(e) {
        e.preventDefault();
        if (currentUser) {
            logout();
        } else {
            openModal(loginModal);
        }
    });

    registerLink.addEventListener('click', function(e) {
        e.preventDefault();
        openModal(registerModal);
    });

    closeLogin.addEventListener('click', function() {
        closeModal(loginModal);
    });

    closeRegister.addEventListener('click', function() {
        closeModal(registerModal);
    });

    toRegister.addEventListener('click', function(e) {
        e.preventDefault();
        closeModal(loginModal);
        setTimeout(() => openModal(registerModal), 100);
    });

    toLogin.addEventListener('click', function(e) {
        e.preventDefault();
        closeModal(registerModal);
        setTimeout(() => openModal(loginModal), 100);
    });

    loginModal.addEventListener('click', function(e) {
        if (e.target === loginModal) closeModal(loginModal);
    });

    registerModal.addEventListener('click', function(e) {
        if (e.target === registerModal) closeModal(registerModal);
    });

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;
        if (!login(username, password)) {
            alert('用户名或密码错误');
        }
    });

    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('regUsername').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;
        const confirmPassword = document.getElementById('regConfirmPassword').value;
        if (password !== confirmPassword) {
            alert('两次密码输入不一致');
            return;
        }
        if (register(username, email, password)) {
            alert('注册成功');
        }
    });

    function performSearch(query) {
        if (!query.trim()) {
            searchResults.classList.remove('active');
            return;
        }
        const filteredProducts = productData.filter(product =>
            product.name.toLowerCase().includes(query.toLowerCase()) ||
            product.category.toLowerCase().includes(query.toLowerCase())
        );
        displaySearchResults(filteredProducts);
    }

    function displaySearchResults(products) {
        if (products.length === 0) {
            searchResults.innerHTML = '<div class="no-results">未找到相关商品</div>';
            searchResults.classList.add('active');
            return;
        }
        searchResults.innerHTML = products.map(product => `
            <div class="search-result-item" data-id="${product.id}">
                <img src="${product.image}" alt="${product.name}">
                <div class="item-info">
                    <h4>${product.name}</h4>
                    <p>${product.category}</p>
                    <p class="price">${product.price}</p>
                </div>
            </div>
        `).join('');
        searchResults.classList.add('active');
        document.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', function() {
                alert('您选择了: ' + productData.find(p => p.id === parseInt(this.dataset.id)).name);
            });
        });
    }

    searchInput.addEventListener('input', function() {
        performSearch(this.value);
    });

    searchInput.addEventListener('focus', function() {
        if (this.value.trim()) {
            performSearch(this.value);
        }
    });

    searchBtn.addEventListener('click', function() {
        performSearch(searchInput.value);
    });

    document.addEventListener('click', function(e) {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.classList.remove('active');
        }
    });

    let csOpen = false;

    csToggle.addEventListener('click', function() {
        csOpen = true;
        csContent.classList.add('active');
        csToggle.classList.add('active');
    });

    csClose.addEventListener('click', function() {
        csOpen = false;
        csContent.classList.remove('active');
        csToggle.classList.remove('active');
    });

    const autoReplies = [
        '您好，请问有什么可以帮助您的？',
        '感谢您的提问，我们正在查看您的问题。',
        '请稍等，我正在为您查询相关信息。',
        '请问您遇到的具体问题是什么？',
        '您可以拨打客服热线：400-100-1111 获取更多帮助。',
        '感谢您的耐心等待，祝您生活愉快！'
    ];

    function addMessage(text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `cs-message ${type}`;
        messageDiv.innerHTML = `<div class="message-content">${text}</div>`;
        csMessages.appendChild(messageDiv);
        csMessages.scrollTop = csMessages.scrollHeight;
    }

    function getAutoReply() {
        return autoReplies[Math.floor(Math.random() * autoReplies.length)];
    }

    function sendMessage() {
        const text = csInput.value.trim();
        if (!text) return;
        if (!currentUser) {
            alert('请先登录后再使用客服功能');
            closeModal(loginModal);
            return;
        }
        addMessage(text, 'user');
        csInput.value = '';
        setTimeout(() => {
            addMessage(getAutoReply(), 'service');
        }, 1000);
    }

    csSend.addEventListener('click', sendMessage);
    csInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    addMessage('欢迎来到联想客服！请问有什么可以帮助您的？', 'service');

    updateHeaderUI();
});
