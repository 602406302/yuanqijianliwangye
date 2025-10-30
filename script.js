// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function () {
    // 初始化所有功能
    initParticles();
    initNavigation();
    initPortfolio();
    initSkills();
    initContactForm();
    initScrollAnimations();
    initMobileMenu();
});

// 粒子效果初始化
function initParticles() {
    const container = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        createParticle(container);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    // 随机颜色（粉紫或亮红）
    const colors = ['#EF7D8C', '#E11B49'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    particle.style.background = randomColor;

    // 随机位置和大小
    const size = Math.random() * 6 + 2;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${Math.random() * 100}%`;

    // 随机动画延迟和持续时间
    const delay = Math.random() * 6;
    const duration = Math.random() * 4 + 4;
    particle.style.animationDelay = `${delay}s`;
    particle.style.animationDuration = `${duration}s`;

    container.appendChild(particle);
}

// 导航功能初始化
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 导航栏滚动效果
    window.addEventListener('scroll', function () {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(251, 222, 206, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'rgba(251, 222, 206, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// 作品集功能初始化
function initPortfolio() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const viewButtons = document.querySelectorAll('.view-btn');
    const portfolioGrid = document.getElementById('portfolio-grid');

    // 示例作品数据
    const portfolioItems = [
        {
            id: 1,
            title: '元气品牌设计',
            description: '为年轻品牌打造的活力视觉系统',
            category: 'branding',
            tags: ['品牌设计', 'UI设计'],
            image: 'uiux/健康运动APP三界面设计.jpg'
        },
        {
            id: 1,
            title: '元气品牌设计',
            description: '为年轻品牌打造的活力视觉系统',
            category: 'branding',
            tags: ['品牌设计', 'UI设计'],
            image: 'uiux/健康运动APP三界面设计.jpg'
        },
        {
            id: 2,
            title: '可爱插画系列',
            description: '充满童趣的Q版角色设计',
            category: 'illustration',
            tags: ['插画', '角色设计'],
            image: 'uiux/健身管理后台UI.jpg'
        },
        {
            id: 3,
            title: '移动端UI设计',
            description: '用户体验优化的界面设计',
            category: 'ui',
            tags: ['UI设计', '用户体验'],
            image: 'uiux/电商三界面UI设计.jpg'
        },
        {
            id: 4,
            title: '包装设计',
            description: '产品包装的创意解决方案',
            category: 'branding',
            tags: ['包装设计', '品牌设计'],
            image: 'uiux/健康运动APP三界面设计.jpg'
        },
        {
            id: 5,
            title: '卡通形象设计',
            description: '企业吉祥物与品牌形象',
            category: 'illustration',
            tags: ['插画', '品牌形象'],
            image: 'uiux/健身管理后台UI.jpg'
        },
        {
            id: 6,
            title: '网页界面设计',
            description: '响应式网站视觉设计',
            category: 'ui',
            tags: ['UI设计', '网页设计'],
            image: 'uiux/电商三界面UI设计.jpg'
        },
        {
            id: 7,
            title: '视频作品展示',
            description: '展示品牌产品的动态效果',
            category: 'video',
            tags: ['视频', '品牌展示'],
            image: 'videos/287510_tiny.mp4'
        },
        {
            id: 8,
            title: '视频作品展示',
            description: '展示品牌产品的动态效果',
            category: 'video',
            tags: ['视频', '品牌展示'],
            image: 'videos/287510_tiny.mp4'
        }
    ];

    // 渲染作品集
    renderPortfolio(portfolioItems);

    // 筛选功能
    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            // 更新激活状态
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            const filter = this.getAttribute('data-filter');
            const filteredItems = filter === 'all'
                ? portfolioItems
                : portfolioItems.filter(item => item.category === filter);

            renderPortfolio(filteredItems);
        });
    });

    // 视图切换功能
    viewButtons.forEach(button => {
        button.addEventListener('click', function () {
            viewButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            const view = this.getAttribute('data-view');
            portfolioGrid.className = `portfolio-grid ${view}-view`;
        });
    });

    function renderPortfolio(items) {
        portfolioGrid.innerHTML = '';

        items.forEach((item, index) => {
            const portfolioItem = document.createElement('div');
            portfolioItem.className = 'portfolio-item';
            portfolioItem.style.animationDelay = `${index * 0.1}s`;

            portfolioItem.innerHTML = `
                <div class="portfolio-image">
                    ${item.image ? (item.image.endsWith('.mp4') || item.image.endsWith('.webm') || item.image.endsWith('.ogg') ?
                    `<video src="${item.image}" alt="${item.title}" class="portfolio-img ${item.category === 'video' ? 'no-scale' : ''}" controls muted loop>
                            <source src="${item.image}" type="video/mp4">
                            您的浏览器不支持视频播放。
                        </video>` :
                    `<img src="${item.image}" alt="${item.title}" class="portfolio-img ${item.category === 'video' ? 'no-scale' : ''}">`) : ''}
                    <span class="portfolio-tag">${item.tags[0]}</span>
                </div>
                <div class="portfolio-content">
                    <h3 class="portfolio-title">${item.title}</h3>
                    <p class="portfolio-description">${item.description}</p>
                    <button class="view-details-btn" onclick="viewProjectDetails(${item.id})">
                        查看详情 <i class="fas fa-arrow-right"></i>
                    </button>
                </div>
            `;

            portfolioGrid.appendChild(portfolioItem);
        });
    }
}

// 查看项目详情
function viewProjectDetails(projectId) {
    // 获取项目数据
    const portfolioItems = [
        {
            id: 1,
            title: '元气品牌设计',
            description: '为年轻品牌打造的活力视觉系统',
            category: 'branding',
            tags: ['品牌设计', 'UI设计'],
            image: 'uiux/健康运动APP三界面设计.jpg'
        },
        {
            id: 2,
            title: '可爱插画系列',
            description: '充满童趣的Q版角色设计',
            category: 'illustration',
            tags: ['插画', '角色设计'],
            image: 'uiux/健身管理后台UI.jpg'
        },
        {
            id: 3,
            title: '移动端UI设计',
            description: '用户体验优化的界面设计',
            category: 'ui',
            tags: ['UI设计', '用户体验'],
            image: 'uiux/电商三界面UI设计.jpg'
        },
        {
            id: 4,
            title: '包装设计',
            description: '产品包装的创意解决方案',
            category: 'branding',
            tags: ['包装设计', '品牌设计'],
            image: 'uiux/健康运动APP三界面设计.jpg'
        },
        {
            id: 5,
            title: '卡通形象设计',
            description: '企业吉祥物与品牌形象',
            category: 'illustration',
            tags: ['插画', '品牌形象'],
            image: 'uiux/健身管理后台UI.jpg'
        },
        {
            id: 6,
            title: '网页界面设计',
            description: '响应式网站视觉设计',
            category: 'ui',
            tags: ['UI设计', '网页设计'],
            image: 'uiux/电商三界面UI设计.jpg'
        },
        {
            id: 7,
            title: '视频作品展示',
            description: '展示品牌产品的动态效果',
            category: 'video',
            tags: ['视频', '品牌展示'],
            image: 'videos/287510_tiny.mp4'
        },
        {
            id: 8,
            title: '视频作品展示',
            description: '展示品牌产品的动态效果',
            category: 'video',
            tags: ['视频', '品牌展示'],
            image: 'videos/287510_tiny.mp4'
        }
    ];
    
    const project = portfolioItems.find(item => item.id === projectId);
    if (project) {
        showImagePreview(project);
    }
}

// 显示图片预览模态框
function showImagePreview(project) {
    // 获取所有作品数据
    const portfolioItems = [
        {
            id: 1,
            title: '元气品牌设计',
            description: '为年轻品牌打造的活力视觉系统',
            category: 'branding',
            tags: ['品牌设计', 'UI设计'],
            image: 'uiux/健康运动APP三界面设计.jpg'
        },
        {
            id: 2,
            title: '可爱插画系列',
            description: '充满童趣的Q版角色设计',
            category: 'illustration',
            tags: ['插画', '角色设计'],
            image: 'uiux/健身管理后台UI.jpg'
        },
        {
            id: 3,
            title: '移动端UI设计',
            description: '用户体验优化的界面设计',
            category: 'ui',
            tags: ['UI设计', '用户体验'],
            image: 'uiux/电商三界面UI设计.jpg'
        },
        {
            id: 4,
            title: '包装设计',
            description: '产品包装的创意解决方案',
            category: 'branding',
            tags: ['包装设计', '品牌设计'],
            image: 'uiux/健康运动APP三界面设计.jpg'
        },
        {
            id: 5,
            title: '卡通形象设计',
            description: '企业吉祥物与品牌形象',
            category: 'illustration',
            tags: ['插画', '品牌形象'],
            image: 'uiux/健身管理后台UI.jpg'
        },
        {
            id: 6,
            title: '网页界面设计',
            description: '响应式网站视觉设计',
            category: 'ui',
            tags: ['UI设计', '网页设计'],
            image: 'uiux/电商三界面UI设计.jpg'
        },
        {
            id: 7,
            title: '视频作品展示',
            description: '展示品牌产品的动态效果',
            category: 'video',
            tags: ['视频', '品牌展示'],
            image: 'videos/287510_tiny.mp4'
        },
        {
            id: 8,
            title: '视频作品展示',
            description: '展示品牌产品的动态效果',
            category: 'video',
            tags: ['视频', '品牌展示'],
            image: 'videos/287510_tiny.mp4'
        }
    ];
    
    let currentIndex = portfolioItems.findIndex(item => item.id === project.id);
    
    // 创建模态框
    const modal = document.createElement('div');
    modal.className = 'image-preview-modal';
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
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    // 创建图片容器
    const imageContainer = document.createElement('div');
    imageContainer.className = 'preview-image-container';
    imageContainer.style.cssText = `
        position: relative;
        max-width: 90%;
        max-height: 90%;
        transform: scale(0.7);
        transition: transform 0.2s ease;
    `;
    
    // 创建图片元素
    let mediaElement;
    if (project.image.endsWith('.mp4') || project.image.endsWith('.webm') || project.image.endsWith('.ogg')) {
        mediaElement = document.createElement('video');
        mediaElement.src = project.image;
        mediaElement.controls = true;
        mediaElement.muted = true;
        mediaElement.loop = true;
        mediaElement.style.cssText = `
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
        `;
    } else {
        mediaElement = document.createElement('img');
        mediaElement.src = project.image;
        mediaElement.alt = project.title;
        mediaElement.style.cssText = `
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
            cursor: zoom-in;
        `;
    }
    
    // 创建关闭按钮
    const closeButton = document.createElement('button');
    closeButton.innerHTML = '×';
    closeButton.className = 'close-button';
    closeButton.style.cssText = `
        position: absolute;
        top: 20px;
        right: 20px;
        background: rgba(255, 255, 255, 0.2);
        border: none;
        color: white;
        font-size: 30px;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        justify-content: center;
        align-items: center;
        transition: background 0.3s ease;
        z-index: 1001;
    `;
    
    // 创建缩放比例显示
    const scaleIndicator = document.createElement('div');
    scaleIndicator.className = 'scale-indicator';
    scaleIndicator.style.cssText = `
        position: absolute;
        top: 20px;
        left: 20px;
        color: white;
        background: rgba(0, 0, 0, 0.7);
        padding: 8px 16px;
        border-radius: 15px;
        font-size: 14px;
        font-weight: 600;
        z-index: 1001;
        opacity: 1;
    `;
    scaleIndicator.textContent = '70%';
    
    // 创建标题
    const title = document.createElement('div');
    title.className = 'preview-title';
    title.textContent = project.title;
    title.style.cssText = `
        position: absolute;
        bottom: 20px;
        left: 20px;
        color: white;
        font-size: 18px;
        background: rgba(0, 0, 0, 0.7);
        padding: 10px 20px;
        border-radius: 20px;
        font-weight: 600;
        z-index: 1001;
    `;
    
    // 创建导航按钮
    const prevButton = document.createElement('button');
    prevButton.innerHTML = '❮';
    prevButton.className = 'nav-button prev-button';
    prevButton.style.cssText = `
        position: absolute;
        left: 20px;
        top: 50%;
        transform: translateY(-50%);
        background: rgba(255, 255, 255, 0.2);
        border: none;
        color: white;
        font-size: 40px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        justify-content: center;
        align-items: center;
        transition: background 0.3s ease;
        z-index: 1001;
    `;
    
    const nextButton = document.createElement('button');
    nextButton.innerHTML = '❯';
    nextButton.className = 'nav-button next-button';
    nextButton.style.cssText = `
        position: absolute;
        right: 20px;
        top: 50%;
        transform: translateY(-50%);
        background: rgba(255, 255, 255, 0.2);
        border: none;
        color: white;
        font-size: 40px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        justify-content: center;
        align-items: center;
        transition: background 0.3s ease;
        z-index: 1001;
    `;
    
    // 创建作品计数器
    const counter = document.createElement('div');
    counter.className = 'preview-counter';
    counter.style.cssText = `
        position: absolute;
        bottom: 20px;
        right: 20px;
        color: white;
        background: rgba(0, 0, 0, 0.7);
        padding: 8px 16px;
        border-radius: 15px;
        font-size: 14px;
        font-weight: 600;
        z-index: 1001;
    `;
    counter.textContent = `${currentIndex + 1} / ${portfolioItems.length}`;
    
    // 组装模态框
    imageContainer.appendChild(mediaElement);
    imageContainer.appendChild(closeButton);
    imageContainer.appendChild(scaleIndicator);
    imageContainer.appendChild(title);
    imageContainer.appendChild(counter);
    modal.appendChild(imageContainer);
    modal.appendChild(prevButton);
    modal.appendChild(nextButton);
    document.body.appendChild(modal);
    
    // 显示模态框
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
    
    // 更新导航按钮状态（循环切换，始终显示按钮）
    function updateNavButtons() {
        prevButton.style.display = 'flex';
        nextButton.style.display = 'flex';
    }
    
    updateNavButtons();
    
    // 切换到指定作品
    function navigateToProject(index) {
        // 实现循环切换
        if (index < 0) {
            currentIndex = portfolioItems.length - 1;
        } else if (index >= portfolioItems.length) {
            currentIndex = 0;
        } else {
            currentIndex = index;
        }
        
        const newProject = portfolioItems[currentIndex];
        
        // 更新标题
        title.textContent = newProject.title;
        
        // 更新计数器
        counter.textContent = `${currentIndex + 1} / ${portfolioItems.length}`;
        
        // 重置缩放
        imageContainer.style.transform = 'scale(0.7)';
        scale = 0.7;
        scaleIndicator.textContent = '70%';
        scaleIndicator.style.opacity = '1';
        
        // 更新媒体元素 - 需要重新创建正确的元素类型
        const isVideo = newProject.image.endsWith('.mp4') || newProject.image.endsWith('.webm') || newProject.image.endsWith('.ogg');
        const isCurrentVideo = mediaElement.tagName === 'VIDEO';
        
        // 如果媒体类型发生变化，需要重新创建元素
        if ((isVideo && !isCurrentVideo) || (!isVideo && isCurrentVideo)) {
            // 移除旧的媒体元素
            imageContainer.removeChild(mediaElement);
            
            // 创建新的媒体元素
            if (isVideo) {
                mediaElement = document.createElement('video');
                mediaElement.src = newProject.image;
                mediaElement.controls = true;
                mediaElement.muted = true;
                mediaElement.loop = true;
                mediaElement.style.cssText = `
                    max-width: 100%;
                    max-height: 100%;
                    object-fit: contain;
                `;
            } else {
                mediaElement = document.createElement('img');
                mediaElement.src = newProject.image;
                mediaElement.alt = newProject.title;
                mediaElement.style.cssText = `
                    max-width: 100%;
                    max-height: 100%;
                    object-fit: contain;
                    cursor: zoom-in;
                `;
            }
            
            // 重新添加到容器中（放在第一个位置）
            imageContainer.insertBefore(mediaElement, imageContainer.firstChild);
        } else {
            // 类型相同，只需更新源
            mediaElement.src = newProject.image;
            if (isVideo) {
                mediaElement.controls = true;
                mediaElement.muted = true;
                mediaElement.loop = true;
                mediaElement.style.cursor = 'default';
            } else {
                mediaElement.alt = newProject.title;
                mediaElement.style.cursor = 'zoom-in';
                mediaElement.controls = false;
            }
        }
        
        updateNavButtons();
    }
    
    // 关闭模态框
    function closeModal() {
        modal.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(modal);
        }, 300);
    }
    
    // 事件监听器
    closeButton.addEventListener('click', closeModal);
    
    prevButton.addEventListener('click', () => {
        navigateToProject(currentIndex - 1);
    });
    
    nextButton.addEventListener('click', () => {
        navigateToProject(currentIndex + 1);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // 键盘导航
    document.addEventListener('keydown', function escHandler(e) {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', escHandler);
        } else if (e.key === 'ArrowLeft') {
            navigateToProject(currentIndex - 1);
        } else if (e.key === 'ArrowRight') {
            navigateToProject(currentIndex + 1);
        }
    });
    
    // 鼠标滚轮缩放功能（仅对图片有效）
    let scale = 0.7;
    const scaleStep = 0.1;
    const maxScale = 3;
    const minScale = 0.5;
    
    if (!project.image.endsWith('.mp4') && !project.image.endsWith('.webm') && !project.image.endsWith('.ogg')) {
        imageContainer.addEventListener('wheel', (e) => {
            e.preventDefault();
            
            if (e.deltaY < 0) {
                // 向上滚动，放大
                scale = Math.min(scale + scaleStep, maxScale);
            } else {
                // 向下滚动，缩小
                scale = Math.max(scale - scaleStep, minScale);
            }
            
            imageContainer.style.transform = `scale(${scale})`;
            
            // 更新缩放比例显示
            const scalePercent = Math.round(scale * 100);
            scaleIndicator.textContent = `${scalePercent}%`;
            scaleIndicator.style.opacity = '1';
            
            // 3秒后隐藏缩放比例
            clearTimeout(scaleIndicator.timeout);
            scaleIndicator.timeout = setTimeout(() => {
                scaleIndicator.style.opacity = '0';
            }, 3000);
        });
        
        // 双击重置缩放
        imageContainer.addEventListener('dblclick', () => {
            scale = 0.7;
            imageContainer.style.transform = 'scale(0.7)';
            scaleIndicator.textContent = '70%';
            scaleIndicator.style.opacity = '1';
            
            clearTimeout(scaleIndicator.timeout);
            scaleIndicator.timeout = setTimeout(() => {
                scaleIndicator.style.opacity = '0';
            }, 3000);
        });
    }
}

// 技能进度条初始化
function initSkills() {
    const progressBars = document.querySelectorAll('.progress-fill-skill');

    // 创建Intersection Observer来检测技能区域是否进入视口
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                progressBars.forEach(bar => {
                    const progress = bar.parentElement.getAttribute('data-progress');
                    bar.style.width = `${progress}%`;
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const skillsSection = document.querySelector('.skills');
    if (skillsSection) {
        observer.observe(skillsSection);
    }
}

// 联系表单初始化
function initContactForm() {
    const contactForm = document.querySelector('.contact-form');
    const copyButton = document.querySelector('.copy-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // 简单的表单验证
            const inputs = this.querySelectorAll('input, select, textarea');
            let isValid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    input.style.borderColor = '#E11B49';
                    isValid = false;
                } else {
                    input.style.borderColor = '#FBDECE';
                }
            });

            if (isValid) {
                // 模拟点赞成功
                const submitBtn = this.querySelector('.submit-btn');
                const originalText = submitBtn.innerHTML;

                submitBtn.innerHTML = '<i class="fas fa-check"></i> 点赞成功！';
                submitBtn.style.background = '#4CAF50';

                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = '#E11B49';
                    this.reset();
                }, 2000);
            }
        });
    }

    if (copyButton) {
        copyButton.addEventListener('click', function () {
            const email = 'hello@yuqidesign.com';
            navigator.clipboard.writeText(email).then(() => {
                this.textContent = '已复制！';
                this.style.background = '#4CAF50';

                setTimeout(() => {
                    this.textContent = '复制';
                    this.style.background = '#EF7D8C';
                }, 2000);
            });
        });
    }
}

// 滚动动画初始化
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(element => {
        observer.observe(element);
    });
}

// 移动端菜单初始化
function initMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function () {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
        });
    }

    // 点击菜单项后关闭移动菜单
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
}

// 平滑滚动到指定板块
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// 添加CSS类用于移动端菜单
const style = document.createElement('style');
style.textContent = `
    @media (max-width: 768px) {
        .nav-menu.active {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: rgba(251, 222, 206, 0.98);
            backdrop-filter: blur(10px);
            padding: 1rem 0;
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }
        
        .nav-toggle.active .bar:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .nav-toggle.active .bar:nth-child(2) {
            opacity: 0;
        }
        
        .nav-toggle.active .bar:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
        
        .grid-view .portfolio-item {
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        }
        
        .list-view .portfolio-item {
            grid-template-columns: 1fr;
        }
        
        .list-view .portfolio-item {
            display: flex;
            flex-direction: row;
        }
        
        .list-view .portfolio-image {
            width: 150px;
            height: 150px;
            flex-shrink: 0;
        }
    }
    
    .view-details-btn {
        margin-top: 1rem;
        padding: 8px 16px;
        background: #E11B49;
        color: white;
        border: none;
        border-radius: 20px;
        cursor: pointer;
        font-size: 0.9rem;
        transition: all 0.3s ease;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .view-details-btn:hover {
        background: #EF7D8C;
        transform: translateX(5px);
    }
`;
document.head.appendChild(style);

// 页面加载进度条
window.addEventListener('load', function () {
    const progressFill = document.querySelector('.progress-fill');
    if (progressFill) {
        progressFill.style.width = '100%';

        setTimeout(() => {
            progressFill.style.opacity = '0';
            setTimeout(() => {
                progressFill.style.display = 'none';
            }, 500);
        }, 1000);
    }
});

// 添加视差滚动效果
window.addEventListener('scroll', function () {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.parallax');

    parallaxElements.forEach(element => {
        const speed = element.getAttribute('data-speed') || 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});