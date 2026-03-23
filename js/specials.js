// specials.js - 江西红色足迹时间线页面交互脚本

document.addEventListener('DOMContentLoaded', function() {
    console.log('江西红色足迹时间线页面加载完成');
    
    // 平滑滚动功能
    const backButton = document.querySelector('.back-button');
    if (backButton) {
        backButton.addEventListener('click', function(e) {
            e.preventDefault();
            const targetUrl = this.getAttribute('href');
            window.location.href = targetUrl;
        });
    }
    
    // 外部链接警告
    const externalLinks = document.querySelectorAll('a[href^="http"]:not([href*="' + window.location.host + '"])');
    externalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (!confirm('您即将离开本站，前往外部网站：' + this.href + '。是否继续？')) {
                e.preventDefault();
            }
        });
    });
    
    // 时间线滚动指示器
    const timelineArrow = document.querySelector('.timeline-arrow');
    const timelineContainer = document.querySelector('.timeline-container');
    
    if (timelineArrow && timelineContainer) {
        // 检查是否可横向滚动
        function checkIfScrollable() {
            if (timelineContainer.scrollWidth > timelineContainer.clientWidth) {
                timelineArrow.style.display = 'block';
            } else {
                timelineArrow.style.display = 'none';
            }
        }
        
        // 初始检查
        checkIfScrollable();
        
        // 窗口大小变化时检查
        window.addEventListener('resize', checkIfScrollable);
        
        // 滚动时隐藏箭头
        timelineContainer.addEventListener('scroll', function() {
            if (timelineContainer.scrollLeft > 50) {
                timelineArrow.style.opacity = '0';
                timelineArrow.style.transition = 'opacity 0.3s ease';
            } else {
                timelineArrow.style.opacity = '1';
            }
        });
    }
    
    // 卡片悬停效果增强
    const timelineCards = document.querySelectorAll('.timeline-card');
    timelineCards.forEach(card => {
        const learnMoreBtn = card.querySelector('.btn-learn-more');
        
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 15px 35px rgba(139, 0, 0, 0.15)';
            
            if (learnMoreBtn) {
                learnMoreBtn.style.transform = 'translateY(-5px)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.1)';
            
            if (learnMoreBtn) {
                learnMoreBtn.style.transform = 'translateY(0)';
            }
        });
    });
});