/**
 * script.js - 个人作品集网站交互逻辑
 * 功能包括：主题切换、导航栏交互、滚动动画、项目筛选、
 * 数字递增动画、返回顶部、移动端菜单、视频控制、表单处理
 */

// ============================================================
// 等待 DOM 加载完成
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();     // 主题切换
  initMobileMenu();      // 移动端菜单
  initScrollNavbar();    // 导航栏滚动效果
  initScrollReveal();    // 滚动入场动画
  initProjectFilters();  // 项目分类筛选
  initCountUp();         // 数字递增动画
  initBackToTop();       // 返回顶部按钮
  initVideoControls();   // 项目视频播放控制
  initContactForm();     // 联系表单提交
  initSmoothScroll();    // 增强平滑滚动
  initActiveNav();       // 导航高亮跟随滚动
});


// ============================================================
// 1. 主题切换（亮色 / 暗色）
// ============================================================
function initThemeToggle() {
  const toggleBtn = document.getElementById('themeToggle');
  const html = document.documentElement;

  // 从 localStorage 读取用户偏好
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    html.setAttribute('data-theme', savedTheme);
  }

  toggleBtn.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);  // 保存偏好
  });
}


// ============================================================
// 2. 移动端菜单切换
// ============================================================
function initMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  // 点击汉堡按钮：展开/收起菜单
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // 点击导航链接后自动关闭菜单
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // 点击页面其他区域关闭菜单
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('open');
    }
  });
}


// ============================================================
// 3. 导航栏滚动效果（滚动后添加阴影）
// ============================================================
function initScrollNavbar() {
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}


// ============================================================
// 4. 滚动入场动画（Intersection Observer）
// ============================================================
function initScrollReveal() {
  // 选取所有带有 reveal-up 类的元素
  const revealElements = document.querySelectorAll('.reveal-up');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // 当元素进入视口时，添加 revealed 类触发 CSS 动画
        entry.target.classList.add('revealed');
        // 动画只触发一次后停止观察
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,      // 元素 15% 可见时触发
    rootMargin: '0px 0px -50px 0px'  // 底部偏移，让动画稍早出现
  });

  revealElements.forEach(el => observer.observe(el));
}


// ============================================================
// 5. 项目分类筛选
// ============================================================
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // 切换按钮激活状态
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          // 显示匹配项目：淡入 + 缩放
          card.style.display = 'block';
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          requestAnimationFrame(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          });
        } else {
          // 隐藏不匹配项目
          card.style.display = 'none';
        }
      });
    });
  });
}


// ============================================================
// 6. 数字递增动画（进入视口时触发的计数器）
// ============================================================
function initCountUp() {
  const statNumbers = document.querySelectorAll('.stat-number');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const count = parseInt(target.dataset.count);
        animateNumber(target, count);
        observer.unobserve(target);  // 只执行一次
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => observer.observe(el));
}

/**
 * 数字递增动画
 * @param {HTMLElement} element - 目标元素
 * @param {number} target - 目标数值
 */
function animateNumber(element, target) {
  let current = 0;
  const increment = Math.ceil(target / 40);  // 约 40 帧完成
  const duration = 40;  // 帧数
  let frame = 0;

  function step() {
    frame++;
    current += increment;
    if (current >= target) {
      element.textContent = target;
      // 如果是 99，加上 % 符号
      if (target === 99) {
        element.textContent = '99%';
      }
      return;
    }
    element.textContent = current;
    requestAnimationFrame(step);
  }

  step();
}


// ============================================================
// 7. 返回顶部按钮
// ============================================================
function initBackToTop() {
  const btn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    // 滚动超过 500px 时显示按钮
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


// ============================================================
// 8. 项目视频播放控制
// ============================================================
function initVideoControls() {
  document.querySelectorAll('.video-toggle').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = btn.closest('.project-card');
      const video = card.querySelector('video');

      if (!video) return;

      if (video.paused) {
        video.play();
        btn.innerHTML = '<i class="fas fa-pause"></i>';
      } else {
        video.pause();
        btn.innerHTML = '<i class="fas fa-play"></i>';
      }
    });
  });

  // 鼠标进入项目卡片时自动播放视频
  document.querySelectorAll('.project-card').forEach(card => {
    const video = card.querySelector('video');
    if (!video) return;

    card.addEventListener('mouseenter', () => {
      video.play();
      const toggleBtn = card.querySelector('.video-toggle');
      if (toggleBtn) toggleBtn.innerHTML = '<i class="fas fa-pause"></i>';
    });

    card.addEventListener('mouseleave', () => {
      video.pause();
      video.currentTime = 0;  // 重置到开头
      const toggleBtn = card.querySelector('.video-toggle');
      if (toggleBtn) toggleBtn.innerHTML = '<i class="fas fa-play"></i>';
    });
  });
}


// ============================================================
// 9. 联系表单提交处理
// ============================================================
function initContactForm() {
  const form = document.getElementById('contactForm');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;

    // 显示发送中状态
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 发送中...';
    submitBtn.disabled = true;

    // 模拟发送（实际部署时可替换为真实的 API 调用）
    setTimeout(() => {
      submitBtn.innerHTML = '<i class="fas fa-check"></i> 已发送！';

      // 重置表单
      form.reset();

      // 3 秒后恢复按钮状态
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 3000);
    }, 1500);
  });
}


// ============================================================
// 10. 增强平滑滚动（兼容不支持 CSS scroll-behavior 的浏览器）
// ============================================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}


// ============================================================
// 11. 导航高亮跟随滚动（检测当前可见区域）
// ============================================================
function initActiveNav() {
  const sections = document.querySelectorAll('.section, .hero');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 150;  // 补偿导航栏高度

    sections.forEach(section => {
      if (section.offsetTop <= scrollPos &&
          section.offsetTop + section.offsetHeight > scrollPos) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}
