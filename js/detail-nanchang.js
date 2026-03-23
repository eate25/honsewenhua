// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    console.log('南昌起义纯文字页面加载完成');
    
    // 1. 导航栏滚动效果
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.opacity = '0.95';
            navbar.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.2)';
        } else {
            navbar.style.opacity = '1';
            navbar.style.boxShadow = 'none';
        }
    });
    

    
	// 确保导航链接正常工作
	document.addEventListener('DOMContentLoaded', function() {
	    const navLinks = document.querySelectorAll('.main-nav a');
	    
	    navLinks.forEach(link => {
	        link.addEventListener('click', function(e) {
	            const href = this.getAttribute('href');
	            
	            // 检查文件是否存在
	            if (href && !href.startsWith('#') && href !== 'javascript:;') {
	                // 这里可以添加文件存在性检查
	                console.log('尝试跳转到：', href);
	            }
	        });
	    });
	});
	
    // 3. 添加段落编号（可选功能）
    function addParagraphNumbers() {
        const paragraphs = document.querySelectorAll('.text-section p');
        paragraphs.forEach((p, index) => {
            p.setAttribute('data-paragraph', index + 1);
        });
    }
    
    // 4. 添加阅读进度指示器
    function addReadingProgress() {
        const progressBar = document.createElement('div');
        progressBar.className = 'reading-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            height: 3px;
            background: #b71c1c;
            z-index: 1000;
            width: 0%;
            transition: width 0.3s ease;
        `;
        document.body.appendChild(progressBar);
        
        window.addEventListener('scroll', function() {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            progressBar.style.width = scrolled + '%';
        });
    }
    
    // 5. 添加打印优化
    function optimizePrint() {
        const printStyle = document.createElement('style');
        printStyle.media = 'print';
        printStyle.textContent = `
            .navbar, .footer { display: none !important; }
            .text-section { box-shadow: none !important; }
            .text-section p { 
                text-indent: 2em !important;
                line-height: 1.8 !important;
            }
            @page { margin: 1.5cm; }
        `;
        document.head.appendChild(printStyle);
    }
    
    // 初始化功能
    addParagraphNumbers();
    addReadingProgress();
    optimizePrint();
    
    console.log('页面交互功能已启用');
});