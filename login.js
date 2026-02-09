// 하드코딩된 사용자 데이터
console.log('[Login] Script loaded');
const USERS = [
    { username: 'admin', password: 'admin123' },
    { username: 'user', password: 'user123' }
];
console.log('[Login] User data initialized:', USERS.length, 'users loaded');

// 페이지 로드 시 이미 로그인되어 있는지 확인
document.addEventListener('DOMContentLoaded', () => {
    console.log('[Login] DOM Content Loaded');
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    console.log('[Login] Checking login status:', isLoggedIn);

    if (isLoggedIn === 'true') {
        console.log('[Login] User already logged in, redirecting to dashboard');
        window.location.href = 'dashboard.html';
    } else {
        console.log('[Login] User not logged in, showing login form');
    }
});

// 로그인 폼 제출 처리
document.getElementById('loginForm').addEventListener('submit', (e) => {
    console.log('[Login] Form submit event triggered');
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('error-message');

    console.log('[Login] Login attempt for username:', username);
    console.log('[Login] Authenticating user...');

    // 사용자 인증
    const user = USERS.find(u => u.username === username && u.password === password);

    if (user) {
        // 로그인 성공
        console.log('[Login] ✓ Authentication successful for user:', username);

        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('username', username);
        console.log('[Login] Session data saved to localStorage');

        // 성공 메시지 표시
        errorMessage.style.color = '#2ecc71';
        errorMessage.textContent = 'Login successful! Redirecting...';
        console.log('[Login] Success message displayed');

        // 대시보드로 리디렉션
        setTimeout(() => {
            console.log('[Login] Redirecting to dashboard...');
            window.location.href = 'dashboard.html';
        }, 1000);
    } else {
        // 로그인 실패
        console.log('[Login] ✗ Authentication failed for username:', username);
        errorMessage.style.color = '#e74c3c';
        errorMessage.textContent = 'Invalid username or password';
        console.log('[Login] Error message displayed');

        // 입력 필드 흔들기 효과
        console.log('[Login] Applying shake animation to input fields');
        const inputs = document.querySelectorAll('input');
        inputs.forEach(input => {
            input.style.animation = 'shake 0.5s';
            setTimeout(() => {
                input.style.animation = '';
            }, 500);
        });
    }
});

// 흔들기 애니메이션 추가
console.log('[Login] Adding shake animation styles to document');
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);
console.log('[Login] Shake animation styles added successfully');
