// changzhengchufa.js - 长征出发于都页面交互脚本

document.addEventListener('DOMContentLoaded', function() {
    console.log('长征出发于都页面已加载');

    // 图片懒加载功能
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
    const cards = document.querySelectorAll('.image-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 8px 24px rgba(199, 42, 42, 0.2)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 4px 12px var(--shadow-color)';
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

    // 图片点击放大查看功能
    const imageCards = document.querySelectorAll('.image-card');
    imageCards.forEach(card => {
        card.addEventListener('click', function() {
            const img = this.querySelector('img');
            const caption = this.querySelector('.image-caption h3').textContent;
            
            // 创建模态框
            const modal = document.createElement('div');
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 1000;
                cursor: pointer;
            `;
            
            const modalImg = document.createElement('img');
            modalImg.src = img.src;
            modalImg.alt = img.alt;
            modalImg.style.cssText = `
                max-width: 90%;
                max-height: 90%;
                object-fit: contain;
                border-radius: 8px;
                box-shadow: 0 0 30px rgba(255, 215, 0, 0.3);
                border: 3px solid var(--accent-gold);
            `;
            
            const captionElement = document.createElement('div');
            captionElement.textContent = caption;
            captionElement.style.cssText = `
                position: absolute;
                bottom: 20px;
                left: 0;
                width: 100%;
                text-align: center;
                color: white;
                font-size: 1.2rem;
                padding: 15px;
                background: rgba(0, 0, 0, 0.7);
            `;
            
            modal.appendChild(modalImg);
            modal.appendChild(captionElement);
            document.body.appendChild(modal);
            
            // 点击关闭模态框
            modal.addEventListener('click', function() {
                document.body.removeChild(this);
            });
            
            // ESC键关闭模态框
            document.addEventListener('keydown', function closeModal(e) {
                if (e.key === 'Escape') {
                    if (modal.parentNode) {
                        document.body.removeChild(modal);
                    }
                    document.removeEventListener('keydown', closeModal);
                }
            });
            
            // 禁止背景滚动
            document.body.style.overflow = 'hidden';
        });
    });
});