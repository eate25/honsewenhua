// ========================
// 珍贵影像页面交互脚本
// ========================

document.addEventListener('DOMContentLoaded', function() {
    // 滚动隐藏导航栏
    let lastScrollTop = 0;
    const header = document.getElementById('mainHeader');
    
    window.addEventListener('scroll', function() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // 向下滚动，隐藏导航栏
            header.classList.add('hidden');
        } else {
            // 向上滚动，显示导航栏
            header.classList.remove('hidden');
        }
        
        lastScrollTop = scrollTop;
    });

    // 2. 侧边按钮点击滚动到对应区域
    const sideButtons = document.querySelectorAll('.side-btn');
    const sections = {
        'all': null, // 全部按钮，滚动到顶部
        'ningbo': document.getElementById('ningbo'),
        'jinggangshan': document.getElementById('jinggangshan'),
        'soviets': document.getElementById('soviets'),
        'longmarch': document.getElementById('longmarch')
    };

    sideButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            
            // 移除所有按钮的 active 状态
            sideButtons.forEach(b => b.classList.remove('active'));
            // 给当前按钮添加 active 状态
            this.classList.add('active');

            if (targetId === 'all') {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            } else {
                const targetSection = sections[targetId];
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // 3. 搜索功能（简单演示，可扩展）
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');

    searchBtn.addEventListener('click', function() {
        const keyword = searchInput.value.trim().toLowerCase();
        if (keyword) {
            alert(`您搜索的关键词是：${keyword}\n（此处可连接后端或前端过滤功能）`);
        }
    });

    // 4. 页面加载时默认激活“全部”按钮
    document.querySelector('.side-btn[data-target="all"]').classList.add('active');
});