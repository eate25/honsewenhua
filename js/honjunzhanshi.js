// hongjunzhanshi.js - 红军战士训练页面交互脚本

// 1. 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    console.log('红军战士训练页面已加载');
    
    // 2. 平滑滚动到锚点（仅针对页面内锚点）
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 3. 图片悬停效果增强
    document.querySelectorAll('.responsive-img').forEach(img => {
        img.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 6px 20px rgba(139, 0, 0, 0.3)';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
        });
    });

    // 4. 导航栏激活状态切换
    const currentPage = window.location.pathname.split('/').pop();
    document.querySelectorAll('.menu a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // 5. 页脚年份自动更新
    const footerYear = document.querySelector('.footer-container');
    if (footerYear) {
        const currentYear = new Date().getFullYear();
        footerYear.innerHTML = `红色历史教育馆 &copy; ${currentYear} 版权所有`;
    }
});

// 6. 图片懒加载（可选增强）
if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[data-src]');
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => {
        observer.observe(img);
    });
}

