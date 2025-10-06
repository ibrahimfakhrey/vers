// ملف JavaScript الرئيسي لتطبيق شلبي فيرس

document.addEventListener('DOMContentLoaded', function() {
    
    // تهيئة التطبيق
    initializeApp();
    
    // إعداد التنقل المحمول
    setupMobileNavigation();
    
    // إعداد التمرير السلس
    setupSmoothScrolling();
    
    // إعداد الرسوم المتحركة عند التمرير
    setupScrollAnimations();
});

/**
 * تهيئة التطبيق الأساسية
 */
function initializeApp() {
    console.log('🚀 تم تحميل شلبي فيرس بنجاح');
    
    // إضافة فئة للجسم لتأكيد تحميل JavaScript
    document.body.classList.add('js-loaded');
    
    // إعداد معالجة الأخطاء العامة
    window.addEventListener('error', function(e) {
        console.error('خطأ في التطبيق:', e.error);
    });
}

/**
 * إعداد التنقل للأجهزة المحمولة
 */
function setupMobileNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            
            // منع التمرير عند فتح القائمة
            document.body.classList.toggle('nav-open');
        });
        
        // إغلاق القائمة عند النقر على رابط
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                document.body.classList.remove('nav-open');
            });
        });
        
        // إغلاق القائمة عند النقر خارجها
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                document.body.classList.remove('nav-open');
            }
        });
    }
}

/**
 * إعداد التمرير السلس للروابط الداخلية
 */
function setupSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // مراعاة ارتفاع شريط التنقل
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * إعداد الرسوم المتحركة عند التمرير
 */
function setupScrollAnimations() {
    // إنشاء مراقب التقاطع للرسوم المتحركة
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // مراقبة العناصر القابلة للتحريك
    const animatedElements = document.querySelectorAll('.stat-item, .gate, .intro-content');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

/**
 * إضافة تأثيرات تفاعلية للبطاقات
 */
function addCardInteractions() {
    const cards = document.querySelectorAll('.card, .course-card, .tool-card, .tip-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

/**
 * إعداد مشغل الفيديو المخصص
 */
function setupVideoPlayer() {
    const videoContainers = document.querySelectorAll('.video-container');
    
    videoContainers.forEach(container => {
        const video = container.querySelector('video');
        const playButton = container.querySelector('.play-button');
        
        if (video && playButton) {
            playButton.addEventListener('click', function() {
                if (video.paused) {
                    video.play();
                    playButton.style.display = 'none';
                } else {
                    video.pause();
                    playButton.style.display = 'block';
                }
            });
            
            video.addEventListener('click', function() {
                if (this.paused) {
                    this.play();
                    playButton.style.display = 'none';
                } else {
                    this.pause();
                    playButton.style.display = 'block';
                }
            });
        }
    });
}

/**
 * إعداد نظام الإشعارات
 */
function setupNotifications() {
    window.showNotification = function(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // إضافة الإشعار إلى الصفحة
        document.body.appendChild(notification);
        
        // إظهار الإشعار
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        // إخفاء الإشعار بعد 3 ثوان
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    };
}

/**
 * إعداد نظام التحميل
 */
function setupLoadingSystem() {
    window.showLoading = function() {
        const loader = document.createElement('div');
        loader.className = 'loading-overlay';
        loader.innerHTML = `
            <div class="loading-spinner">
                <div class="spinner"></div>
                <p>جاري التحميل...</p>
            </div>
        `;
        document.body.appendChild(loader);
        return loader;
    };
    
    window.hideLoading = function(loader) {
        if (loader && loader.parentNode) {
            loader.parentNode.removeChild(loader);
        }
    };
}

/**
 * إعداد نظام البحث المحلي
 */
function setupLocalSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchResults = document.querySelector('.search-results');
    
    if (searchInput && searchResults) {
        let searchTimeout;
        
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            const query = this.value.trim();
            
            if (query.length < 2) {
                searchResults.innerHTML = '';
                searchResults.style.display = 'none';
                return;
            }
            
            searchTimeout = setTimeout(() => {
                performSearch(query);
            }, 300);
        });
    }
}

/**
 * تنفيذ البحث المحلي
 */
function performSearch(query) {
    // هذه دالة أساسية للبحث - يمكن تطويرها لاحقاً
    const searchableElements = document.querySelectorAll('[data-searchable]');
    const results = [];
    
    searchableElements.forEach(element => {
        const text = element.textContent.toLowerCase();
        if (text.includes(query.toLowerCase())) {
            results.push({
                title: element.dataset.title || element.textContent.substring(0, 50),
                url: element.dataset.url || '#',
                element: element
            });
        }
    });
    
    displaySearchResults(results);
}

/**
 * عرض نتائج البحث
 */
function displaySearchResults(results) {
    const searchResults = document.querySelector('.search-results');
    
    if (!searchResults) return;
    
    if (results.length === 0) {
        searchResults.innerHTML = '<p class="no-results">لا توجد نتائج</p>';
    } else {
        const resultsHTML = results.map(result => `
            <div class="search-result-item">
                <a href="${result.url}">${result.title}</a>
            </div>
        `).join('');
        
        searchResults.innerHTML = resultsHTML;
    }
    
    searchResults.style.display = 'block';
}

/**
 * إعداد نظام التقييم بالنجوم
 */
function setupStarRating() {
    const starRatings = document.querySelectorAll('.star-rating');
    
    starRatings.forEach(rating => {
        const stars = rating.querySelectorAll('.star');
        
        stars.forEach((star, index) => {
            star.addEventListener('click', function() {
                const ratingValue = index + 1;
                
                // تحديث النجوم المرئية
                stars.forEach((s, i) => {
                    if (i < ratingValue) {
                        s.classList.add('active');
                    } else {
                        s.classList.remove('active');
                    }
                });
                
                // حفظ التقييم
                rating.dataset.rating = ratingValue;
                
                // إرسال التقييم (يمكن تطويره لاحقاً)
                console.log('تم التقييم:', ratingValue);
            });
        });
    });
}

/**
 * إعداد نظام المفضلة
 */
function setupFavorites() {
    const favoriteButtons = document.querySelectorAll('.favorite-btn');
    
    favoriteButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const itemId = this.dataset.itemId;
            const isFavorite = this.classList.contains('active');
            
            if (isFavorite) {
                this.classList.remove('active');
                removeFavorite(itemId);
            } else {
                this.classList.add('active');
                addFavorite(itemId);
            }
        });
    });
}

/**
 * إضافة عنصر للمفضلة
 */
function addFavorite(itemId) {
    let favorites = JSON.parse(localStorage.getItem('shalabi_favorites') || '[]');
    if (!favorites.includes(itemId)) {
        favorites.push(itemId);
        localStorage.setItem('shalabi_favorites', JSON.stringify(favorites));
        showNotification('تم إضافة العنصر للمفضلة', 'success');
    }
}

/**
 * إزالة عنصر من المفضلة
 */
function removeFavorite(itemId) {
    let favorites = JSON.parse(localStorage.getItem('shalabi_favorites') || '[]');
    favorites = favorites.filter(id => id !== itemId);
    localStorage.setItem('shalabi_favorites', JSON.stringify(favorites));
    showNotification('تم إزالة العنصر من المفضلة', 'info');
}

/**
 * تحميل المفضلة المحفوظة
 */
function loadFavorites() {
    const favorites = JSON.parse(localStorage.getItem('shalabi_favorites') || '[]');
    
    favorites.forEach(itemId => {
        const btn = document.querySelector(`[data-item-id="${itemId}"]`);
        if (btn) {
            btn.classList.add('active');
        }
    });
}

// تهيئة الأنظمة الإضافية عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    setupNotifications();
    setupLoadingSystem();
    setupLocalSearch();
    setupStarRating();
    setupFavorites();
    loadFavorites();
    addCardInteractions();
    setupVideoPlayer();
});

// تصدير الدوال للاستخدام العام
window.ShalabiFunctions = {
    showNotification: window.showNotification,
    showLoading: window.showLoading,
    hideLoading: window.hideLoading,
    addFavorite: addFavorite,
    removeFavorite: removeFavorite
};