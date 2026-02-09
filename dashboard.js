// 하드코딩된 활동 데이터
console.log('[Dashboard] Script loaded');
const ACTIVITIES = [
    { time: '2 minutes ago', text: 'New user registration: john.doe@example.com' },
    { time: '15 minutes ago', text: 'Server backup completed successfully' },
    { time: '1 hour ago', text: 'Payment processed: Order #12345 ($299.99)' },
    { time: '2 hours ago', text: 'System update installed: v2.4.1' },
    { time: '3 hours ago', text: 'New support ticket created: #SUPP-8901' }
];
console.log('[Dashboard] Activities data loaded:', ACTIVITIES.length, 'activities');

// 페이지 로드 시 인증 확인
document.addEventListener('DOMContentLoaded', () => {
    console.log('[Dashboard] DOM Content Loaded');

    const isLoggedIn = localStorage.getItem('isLoggedIn');
    console.log('[Dashboard] Checking authentication status:', isLoggedIn);

    if (isLoggedIn !== 'true') {
        console.log('[Dashboard] User not authenticated, redirecting to login');
        window.location.href = 'index.html';
        return;
    }

    console.log('[Dashboard] User authenticated, initializing dashboard');

    // 사용자 이름 표시
    const username = localStorage.getItem('username');
    console.log('[Dashboard] Loading user profile:', username);
    document.getElementById('currentUser').textContent = username || 'Admin User';
    console.log('[Dashboard] User profile displayed');

    // 활동 목록 렌더링
    console.log('[Dashboard] Rendering activities...');
    renderActivities();

    // 실시간 업데이트 시뮬레이션
    console.log('[Dashboard] Starting realtime updates...');
    startRealtimeUpdates();
});

// 활동 목록 렌더링
function renderActivities() {
    console.log('[Dashboard] renderActivities() called');
    const activityList = document.getElementById('activityList');
    activityList.innerHTML = '';
    console.log('[Dashboard] Activity list cleared');

    ACTIVITIES.forEach((activity, index) => {
        console.log(`[Dashboard] Rendering activity ${index + 1}:`, activity.text);
        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        activityItem.innerHTML = `
            <div class="activity-time">${activity.time}</div>
            <div class="activity-text">${activity.text}</div>
        `;
        activityList.appendChild(activityItem);
    });
    console.log('[Dashboard] All activities rendered successfully');
}

// 로그아웃 처리
document.getElementById('logoutBtn').addEventListener('click', () => {
    console.log('[Dashboard] Logout button clicked');

    if (confirm('Are you sure you want to logout?')) {
        console.log('[Dashboard] Logout confirmed by user');
        console.log('[Dashboard] Clearing session data...');
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('username');
        console.log('[Dashboard] Session data cleared');
        console.log('[Dashboard] Redirecting to login page...');
        window.location.href = 'index.html';
    } else {
        console.log('[Dashboard] Logout cancelled by user');
    }
});

// 네비게이션 아이템 클릭 처리
console.log('[Dashboard] Setting up navigation event listeners');
document.querySelectorAll('.nav-item').forEach((item, index) => {
    console.log(`[Dashboard] Attaching click handler to nav item ${index + 1}`);
    item.addEventListener('click', (e) => {
        console.log('[Dashboard] Navigation item clicked');
        e.preventDefault();

        // 모든 네비게이션 아이템에서 active 클래스 제거
        console.log('[Dashboard] Removing active class from all nav items');
        document.querySelectorAll('.nav-item').forEach(navItem => {
            navItem.classList.remove('active');
        });

        // 클릭된 아이템에 active 클래스 추가
        item.classList.add('active');
        const page = item.getAttribute('data-page');
        console.log(`[Dashboard] Navigating to: ${page}`);
        console.log(`[Dashboard] Active class added to ${page} nav item`);

        // 실제 프로젝트에서는 여기서 페이지 전환 로직 구현
        // 예: 다른 컴포넌트 로드, 라우팅 등
    });
});
console.log('[Dashboard] Navigation event listeners setup complete');

// 실시간 업데이트 시뮬레이션
function startRealtimeUpdates() {
    console.log('[Dashboard] startRealtimeUpdates() called');

    // 통계 애니메이션
    console.log('[Dashboard] Starting stats animation...');
    animateValue('totalUsers', 1000, 1234, 2000);
    animateValue('orders', 500, 567, 2000);

    // 주기적으로 통계 업데이트 (30초마다)
    console.log('[Dashboard] Setting up periodic stats update (every 30s)');
    setInterval(() => {
        console.log('[Dashboard] Periodic stats update triggered');
        updateStats();
    }, 30000);
}

// 숫자 애니메이션 함수
function animateValue(id, start, end, duration) {
    console.log(`[Dashboard] animateValue() called for ${id}: ${start} → ${end} (${duration}ms)`);
    const element = document.getElementById(id);
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
            console.log(`[Dashboard] Animation completed for ${id}`);
        }

        // 숫자 포맷팅
        if (id === 'revenue') {
            element.textContent = `$${Math.floor(current).toLocaleString()}`;
        } else if (id === 'satisfaction') {
            element.textContent = `${current.toFixed(1)}%`;
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// 통계 업데이트 함수
function updateStats() {
    console.log('[Dashboard] updateStats() called');
    const totalUsers = document.getElementById('totalUsers');
    const currentValue = parseInt(totalUsers.textContent.replace(',', ''));
    const newValue = currentValue + Math.floor(Math.random() * 10);
    console.log(`[Dashboard] Updating total users: ${currentValue} → ${newValue}`);

    animateValue('totalUsers', currentValue, newValue, 1000);
}

// 프로그레스 바 애니메이션
window.addEventListener('load', () => {
    console.log('[Dashboard] Window load event triggered');
    console.log('[Dashboard] Animating progress bars...');
    const progressFills = document.querySelectorAll('.progress-fill');
    console.log(`[Dashboard] Found ${progressFills.length} progress bars`);

    progressFills.forEach((fill, index) => {
        const width = fill.style.width;
        console.log(`[Dashboard] Animating progress bar ${index + 1} to ${width}`);
        fill.style.width = '0';
        setTimeout(() => {
            fill.style.width = width;
        }, 100);
    });
    console.log('[Dashboard] Progress bar animations started');
});
