// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 1. 图片懒加载效果
    const images = document.querySelectorAll('.responsive-img');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px 0px',
        threshold: 0.1
    });

    images.forEach(img => {
        imageObserver.observe(img);
    });

    // 2. 导航栏滚动效果
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. 油画和地标卡片悬停动画
    const cards = document.querySelectorAll('.painting-section, .landmark-item');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.05)';
        });
    });

    // 5. 打印功能
    const printButton = document.createElement('button');
    printButton.innerHTML = '<i class="fas fa-print"></i> 打印本页';
    printButton.className = 'print-btn';
    printButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #8b0000;
        color: white;
        border: none;
        padding: 10px 15px;
        border-radius: 50px;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        transition: all 0.3s;
    `;
    
    printButton.addEventListener('mouseenter', function() {
        this.style.background = '#a52a2a';
        this.style.transform = 'scale(1.05)';
    });
    
    printButton.addEventListener('mouseleave', function() {
        this.style.background = '#8b0000';
        this.style.transform = 'scale(1)';
    });
    
    printButton.addEventListener('click', function() {
        window.print();
    });
    
    document.body.appendChild(printButton);

    // 6. 暗黑模式切换（可选功能）
    const darkModeToggle = document.createElement('button');
    darkModeToggle.innerHTML = '<i class="fas fa-moon"></i> 暗黑模式';
    darkModeToggle.className = 'dark-mode-toggle';
    darkModeToggle.style.cssText = `
        position: fixed;
        bottom: 80px;
        right: 20px;
        background: #333;
        color: white;
        border: none;
        padding: 10px 15px;
        border-radius: 50px;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        transition: all 0.3s;
    `;
    
    let isDarkMode = false;
    
    darkModeToggle.addEventListener('click', function() {
        isDarkMode = !isDarkMode;
        document.body.classList.toggle('dark-mode', isDarkMode);
        this.innerHTML = isDarkMode ? '<i class="fas fa-sun"></i> 明亮模式' : '<i class="fas fa-moon"></i> 暗黑模式';
        
        if (isDarkMode) {
            document.body.style.backgroundColor = '#121212';
            document.body.style.color = '#e0e0e0';
        } else {
            document.body.style.backgroundColor = '#f5f5f5';
            document.body.style.color = '#333';
        }
    });
    
    document.body.appendChild(darkModeToggle);
});

// 导航栏滚动样式增强
const style = document.createElement('style');
style.textContent = `
    .navbar.scrolled {
        background: linear-gradient(135deg, #660000, #8b0000);
        padding: 0.5rem 0;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    }
    
    .dark-mode .article-content,
    .dark-mode .painting-section,
    .dark-mode .landmark-item {
        background: #1e1e1e;
        color: #e0e0e0;
    }
    
    .dark-mode .article-title,
    .dark-mode .painting-title,
    .dark-mode .landmark-title {
        color: #ff6b6b;
    }
    
    .dark-mode .painting-description,
    .dark-mode .landmark-desc {
        color: #cccccc;
    }
    
    .dark-mode .footer {
        background: #222;
        color: #ccc;
    }
`;
document.head.appendChild(style);