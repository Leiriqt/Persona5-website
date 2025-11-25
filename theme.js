const themes = ['light', 'dark', 'red', 'blue', 'green'];

function toggleTheme() {
    const body = document.body;
    const currentTheme = body.dataset.theme;
const currentIndex = themes.indexOf(currentTheme);
    const nextIndex = (currentIndex + 1) % themes.length;
    const newTheme = themes[nextIndex];
    body.dataset.theme = newTheme;
    localStorage.setItem('theme', newTheme);
}

document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.dataset.theme = savedTheme;
});