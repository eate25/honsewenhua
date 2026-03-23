// 历史脉络页面交互脚本
document.addEventListener('DOMContentLoaded', function() {
    console.log('历史脉络页面加载完成');
    
	// 获取导航栏元素
	const header = document.querySelector('.main-header');
	
	// 初始化变量
	let lastScrollTop = 0; // 记录上一次滚动的位置
	
	// 监听滚动事件
	window.addEventListener('scroll', function() {
	    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
	
	    // 判断滚动方向
	    if (scrollTop > lastScrollTop) {
	        // 向下滚动：隐藏导航栏
	        // 但要确保页面顶部（scrollTop > 0）才隐藏，避免刚打开页面就消失
	        if (scrollTop > 50) {
	            header.classList.add('hidden');
	        }
	    } else {
	        // 向上滚动：显示导航栏
	        header.classList.remove('hidden');
	    }
	
	    // 更新上一次滚动位置
	    lastScrollTop = scrollTop;
	});
	
    // 阶段切换功能
    const navButtons = document.querySelectorAll('.nav-btn');
    const historicalPhases = document.querySelectorAll('.historical-phase');
    
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const phaseId = this.getAttribute('data-phase');
            
            // 更新按钮状态
            navButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // 更新内容显示
            historicalPhases.forEach(phase => {
                phase.classList.remove('active');
                if (phase.id === phaseId) {
                    setTimeout(() => {
                        phase.classList.add('active');
                    }, 10);
                }
            });
            
            // 平滑滚动到内容顶部
            document.querySelector('.historical-content').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });
    
    // 卡片悬停效果
    const timelineCards = document.querySelectorAll('.timeline-card');
    timelineCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = '0 20px 40px rgba(192, 0, 0, 0.15)';
            
            // 高亮时间标记
            const marker = this.querySelector('.timeline-marker');
            if (marker) {
                marker.style.transform = 'scale(1.1)';
                marker.style.boxShadow = '0 0 15px rgba(192, 0, 0, 0.3)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.08)';
            
            // 恢复时间标记
            const marker = this.querySelector('.timeline-marker');
            if (marker) {
                marker.style.transform = 'scale(1)';
                marker.style.boxShadow = 'none';
            }
        });
    });
    
    // 返回首页按钮动画
    const backHomeBtn = document.querySelector('.back-home');
    if (backHomeBtn) {
        backHomeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const targetUrl = this.getAttribute('href');
            
            // 添加点击动画
            this.style.transform = 'scale(0.95)';
            
            // 延迟跳转
            setTimeout(() => {
                window.location.href = targetUrl;
            }, 200);
        });
    }
    
    // 页面加载动画
    function initPageAnimations() {
        const pageHeader = document.querySelector('.page-header');
        const activePhase = document.querySelector('.historical-phase.active');
        
        if (pageHeader) {
            pageHeader.style.opacity = '0';
            pageHeader.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                pageHeader.style.transition = 'all 0.8s ease';
                pageHeader.style.opacity = '1';
                pageHeader.style.transform = 'translateY(0)';
            }, 300);
        }
        
        if (activePhase) {
            activePhase.style.opacity = '0';
            activePhase.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                activePhase.style.transition = 'all 0.8s ease 0.3s';
                activePhase.style.opacity = '1';
                activePhase.style.transform = 'translateY(0)';
            }, 500);
        }
    }
    
    // 初始化页面动画
    setTimeout(initPageAnimations, 100);
    
    // 键盘导航支持
    document.addEventListener('keydown', function(e) {
        const activeBtn = document.querySelector('.nav-btn.active');
        if (!activeBtn) return;
        
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            // 下一个阶段
            const nextBtn = activeBtn.nextElementSibling;
            if (nextBtn && nextBtn.classList.contains('nav-btn')) {
                nextBtn.click();
            }
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            // 上一个阶段
            const prevBtn = activeBtn.previousElementSibling;
            if (prevBtn && prevBtn.classList.contains('nav-btn')) {
                prevBtn.click();
            }
        }
    });
});