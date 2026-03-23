// main.js - 江西红色文化网站交互功能 (带防抖优化)

document.addEventListener('DOMContentLoaded', function() {
    // 1. 移动端导航菜单切换功能
    const navToggle = document.querySelector('.nav-toggle');
    const mainNavList = document.querySelector('.main-nav ul');

    if (navToggle && mainNavList) {
        navToggle.addEventListener('click', function() {
            mainNavList.classList.toggle('active');
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
        });
    }
    
    // 2. 【核心修复】滚动隐藏导航栏效果 (带防抖优化)
    const header = document.querySelector('.main-header');
    let isScrolling = false;
    let lastScrollY = window.scrollY;
    
    // 添加防抖函数
    function debounceScroll() {
        if (!isScrolling) {
            isScrolling = true;
            
            // 使用 requestAnimationFrame 优化性能
            requestAnimationFrame(function() {
                // 设置阈值缓冲，避免在阈值附近抖动
                const currentScrollY = window.scrollY;
                
                // 向下滚动超过 100px 时添加 scrolled 类
                // 向上滚动到 80px 以下时移除 scrolled 类 (提供20px缓冲)
                if (currentScrollY > 100) {
                    header.classList.add('scrolled');
                } else if (currentScrollY < 80) {
                    header.classList.remove('scrolled');
                }
                
                lastScrollY = currentScrollY;
                isScrolling = false;
            });
        }
    }
    
    // 监听滚动事件，使用防抖优化
    window.addEventListener('scroll', debounceScroll);
    
    // 3. 平滑滚动到锚点链接
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            if (href.startsWith('#') && document.querySelector(href)) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({
                    behavior: 'smooth'
                });
                // 移动端点击后关闭菜单
                if (window.innerWidth <= 768 && mainNavList) {
                    mainNavList.classList.remove('active');
                    if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
                }
            }
        });
    });

    console.log('江西红色文化网站 - 交互脚本加载完成，滚动隐藏功能已启用。');
});