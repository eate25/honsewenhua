// suquanye.js - 苏区农业与土地革命页面交互脚本

document.addEventListener('DOMContentLoaded', function() {
    // 图片懒加载（可选增强）
    const images = document.querySelectorAll('.image-card img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.classList.add('loaded');
        });
    });

    // 导航菜单激活状态切换
    const menuLinks = document.querySelectorAll('.menu a');
    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            menuLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // 卡片悬停动画增强
    const cards = document.querySelectorAll('.card, .image-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 8px 24px rgba(199, 42, 42, 0.2)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 4px 12px var(--shadow-color)';
        });
    });

    // 滚动时导航栏高亮（可选）
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'linear-gradient(135deg, #7a0000, #8a2525)';
        } else {
            navbar.style.background = 'linear-gradient(135deg, #8b0000, #a52a2a)';
        }
    });

    // 打印页面提示（可选）
    const printBtn = document.createElement('button');
    printBtn.innerHTML = '<i class="fas fa-print"></i> 打印页面';
    printBtn.className = 'print-btn';
    printBtn.style.position = 'fixed';
    printBtn.style.bottom = '20px';
    printBtn.style.right = '20px';
    printBtn.style.padding = '10px 15px';
    printBtn.style.backgroundColor = var(--primary-color);
    printBtn.style.color = 'white';
    printBtn.style.border = 'none';
    printBtn.style.borderRadius = '4px';
    printBtn.style.cursor = 'pointer';
    printBtn.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
    printBtn.style.zIndex = '9999';
    document.body.appendChild(printBtn);

    printBtn.addEventListener('click', function() {
        window.print();
    });
});