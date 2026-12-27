// The page works without this file. It only adds the theme switch and the copy button.

const root = document.documentElement;
const systemDark = matchMedia('(prefers-color-scheme: dark)');
const themeButton = document.getElementById('theme');
const themeLabel = document.getElementById('theme-label');

const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches);

// The button names the theme you would switch to
function updateThemeLabel() {
    themeLabel.textContent = isDark() ? 'Light' : 'Dark';
}

themeButton.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    updateThemeLabel();
    // Private windows can refuse storage. The switch still works for this visit.
    try { localStorage.setItem('color-scheme', next); } catch {}
});

systemDark.addEventListener('change', updateThemeLabel);
updateThemeLabel();
themeButton.hidden = false;

const copyButton = document.getElementById('copy');
const copyLabel = document.getElementById('copy-label');

if (navigator.clipboard) {
    let reset;
    copyButton.hidden = false;
    copyButton.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(copyButton.dataset.copy);
            copyLabel.textContent = 'Copied';
        } catch {
            copyLabel.textContent = 'Copy failed';
        }
        clearTimeout(reset);
        reset = setTimeout(() => { copyLabel.textContent = 'Copy'; }, 2000);
    });
}
