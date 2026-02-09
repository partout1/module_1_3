// 테마 관리 유틸리티
console.log('[Theme] Theme utility script loaded');

// 현재 테마 가져오기
function getCurrentTheme() {
    const theme = localStorage.getItem('theme') || 'dark';
    console.log('[Theme] Getting current theme:', theme);
    return theme;
}

// 테마 설정
function setTheme(theme) {
    console.log('[Theme] Setting theme to:', theme);
    localStorage.setItem('theme', theme);
    document.body.classList.remove('light-mode', 'dark-mode');
    document.body.classList.add(`${theme}-mode`);

    // 테마 아이콘 업데이트
    updateThemeIcon(theme);
    console.log('[Theme] Theme applied successfully:', theme);
}

// 테마 토글
function toggleTheme() {
    console.log('[Theme] Toggle theme triggered');
    const currentTheme = getCurrentTheme();
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    console.log('[Theme] Switching from', currentTheme, 'to', newTheme);
    setTheme(newTheme);
}

// 테마 아이콘 업데이트
function updateThemeIcon(theme) {
    console.log('[Theme] Updating theme icon for:', theme);
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
        themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
        themeBtn.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
        console.log('[Theme] Theme icon updated');
    }
}

// 페이지 로드 시 테마 적용
document.addEventListener('DOMContentLoaded', () => {
    console.log('[Theme] DOM Content Loaded - Initializing theme');
    const theme = getCurrentTheme();
    setTheme(theme);

    // 테마 토글 버튼 이벤트 리스너
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
        console.log('[Theme] Theme toggle button found, attaching event listener');
        themeBtn.addEventListener('click', () => {
            console.log('[Theme] Theme toggle button clicked');
            toggleTheme();
        });
    }
});
