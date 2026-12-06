const storageKey = 'resume.browserInfo';
const contactSessionKey = 'resume.contactShown';
const variant = 4;

const browserInfo = {
    'User-Agent': navigator.userAgent,
    'Платформа': navigator.platform,
    'Постачальник браузера': navigator.vendor,
    'Мови браузера': navigator.languages.join(', '),
};
const browserHints = navigator.userAgentData;
if (browserHints) {
    browserInfo['Бренди браузера'] = browserHints.brands.map(({ brand, version }) => brand + ' ' + version).join(', ');
    browserInfo['ОС за Client Hints'] = browserHints.platform;
    browserInfo['Мобільний браузер'] = browserHints.mobile ? 'так' : 'ні';
}
const browserInfoList = document.querySelector('#browser-info');

try {
    localStorage.setItem(storageKey, JSON.stringify(browserInfo));
    const savedInfo = JSON.parse(localStorage.getItem(storageKey));

    for (const [label, value] of Object.entries(savedInfo)) {
        const item = document.createElement('li');
        item.textContent = label + ': ' + (value || 'немає даних');
        browserInfoList.append(item);
    }
} catch {
    const item = document.createElement('li');
    item.textContent = 'Сховище браузера недоступне.';
    browserInfoList.append(item);
}

async function loadReviews() {
    const status = document.querySelector('#reviews-status');
    const reviewsList = document.querySelector('#reviews-list');
    const template = document.querySelector('#review-template');

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/' + variant + '/comments');
        if (!response.ok) {
            throw new Error('HTTP ' + response.status);
        }

        const reviews = await response.json();
        if (reviews.length > 0) {
            reviews.push({
                name: 'Mark Bennett',
                body: 'Hired someone to fix my PC. A couple of months later, I noticed it had 16 GB less RAM. Guess the technician took a stick as a tip.',
            });
        }
        for (const review of reviews) {
            const card = template.content.cloneNode(true);
            card.querySelector('h3').textContent = review.name;
            card.querySelector('p').textContent = review.body;
            reviewsList.append(card);
        }
        status.textContent = reviews.length === 0 ? 'Відгуків поки немає.' : '';
    } catch {
        status.textContent = 'Не вдалося завантажити відгуки.';
    }
}

loadReviews();

const contactDialog = document.querySelector('#contact-dialog');
let contactShown = false;
try {
    contactShown = sessionStorage.getItem(contactSessionKey) === '1';
} catch {
    // Якщо сховище заблоковане, таймер працює до перезавантаження.
}
const contactTimer = contactShown ? null : setTimeout(openContact, 60000);

function openContact() {
    clearTimeout(contactTimer);
    if (!contactDialog.open) {
        contactDialog.showModal();
        try {
            sessionStorage.setItem(contactSessionKey, '1');
        } catch {
            // Діалог залишається доступним у поточному завантаженні.
        }
    }
}

document.querySelector('#open-contact').addEventListener('click', openContact);
document.querySelector('#close-contact').addEventListener('click', () => contactDialog.close());

const themeButton = document.querySelector('#theme-toggle');

function getTimeTheme() {
    const hour = new Date().getHours();
    return hour >= 7 && hour < 21 ? 'light' : 'dark';
}

function applyTheme(theme) {
    document.body.dataset.theme = theme;
    themeButton.setAttribute('aria-pressed', String(theme === 'dark'));
}

let scheduledTheme = getTimeTheme();
applyTheme(scheduledTheme);

themeButton.addEventListener('click', () => {
    applyTheme(document.body.dataset.theme === 'dark' ? 'light' : 'dark');
});

setInterval(() => {
    const nextTheme = getTimeTheme();
    if (nextTheme !== scheduledTheme) {
        scheduledTheme = nextTheme;
        applyTheme(nextTheme);
    }
}, 1000);
