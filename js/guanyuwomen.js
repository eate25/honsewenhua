// guanyuwomen.js - 关于我们页面交互脚本

document.addEventListener('DOMContentLoaded', function() {
    console.log('关于我们页面已加载');

    // 导航菜单激活状态切换
    const menuLinks = document.querySelectorAll('.menu a');
    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // 检查是否是页面内锚点
            if (this.getAttribute('href').startsWith('#') && document.querySelector(this.getAttribute('href'))) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
            // 如果是页面跳转链接，保持默认行为
        });
    });

    // 卡片悬停动画
    const cards = document.querySelectorAll('.purpose-item, .feature-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 8px 24px rgba(199, 42, 42, 0.2)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 4px 12px rgba(199, 42, 42, 0.1)';
        });
    });

    // 滚动时导航栏效果
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'linear-gradient(135deg, #7a0000, #8a2525)';
        } else {
            navbar.style.background = 'linear-gradient(135deg, #8b0000, #a52a2a)';
        }
    });

    // 打印功能按钮
    const printBtn = document.createElement('button');
    printBtn.innerHTML = '<i class="fas fa-print"></i> 打印本页';
    printBtn.className = 'print-btn';
    printBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: var(--accent-red);
        color: white;
        border: none;
        padding: 10px 15px;
        border-radius: 4px;
        cursor: pointer;
        box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        z-index: 9999;
        transition: all 0.3s ease;
    `;
    document.body.appendChild(printBtn);

    printBtn.addEventListener('mouseenter', function() {
        this.style.backgroundColor = '#8b0000';
        this.style.transform = 'scale(1.05)';
    });

    printBtn.addEventListener('mouseleave', function() {
        this.style.backgroundColor = 'var(--accent-red)';
        this.style.transform = 'scale(1)';
    });

    printBtn.addEventListener('click', function() {
        window.print();
    });

    // 添加打印样式
    const printStyle = document.createElement('style');
    printStyle.media = 'print';
    printStyle.textContent = `
        .navbar, .footer, .print-btn { display: none !important; }
        .hero { background: white !important; color: black !important; }
        .introduction, .purpose, .development, .features, .disclaimer { 
            box-shadow: none !important; 
            border: 1px solid #ddd !important;
        }
        @page { margin: 1.5cm; }
    `;
    document.head.appendChild(printStyle);
});