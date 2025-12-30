console.log("LUD: Начало загрузки скрипта...");

// Глобальные переменные
let currentTab = 'monthly';
let monthlyTasks = [];
let weeklyTasks = [];
let journalEntries = [];
let memories = [];
let calendarEvents = [];
let photos = [];
let bucketList = [];
let moodData = [];
let totalTime = 0;
let currentChallengeTab = 'monthly';
let currentMonth = new Date();

// Данные для генератора свиданий
const dateIdeas = [
    "🍽️ Ужин при свечах дома", "🎬 Киномарафон", "🎨 Совместное рисование", "🚶‍♀️ Прогулка по новому району",
    "🎮 Игровая вечеринка", "🍰 Печенье и какао", "🌅 Встреча рассвета", "📚 Чтение книги вслух",
    "🎵 Создание плейлиста", "🏃‍♀️ Спортивная дата", "🧩 Головоломки", "🌳 Пикник",
    "🍷 Дегустация вин/сыров", "💃 Танцевальный класс", "🎭 Поход в театр", "🏊 Бассейн/спа",
    "🌸 Сезонное мероприятие", "🚗 Путешествие", "🏛️ Экскурсия по городу", "🍳 Кулинарный поединок",
    "🌃 Наблюдение за звездами", "🎪 Цирк/аттракционы", "🛍️ Шоппинг с сюрпризами", "🏕️ Палаточный поход", "💌 Любовные письма"
];

// Вопросы для теста языков любви
const loveQuizQuestions = [
    { question: "Я чувствую себя любимым(ой), когда мой партнер...", answers: [
        { text: "Говорит мне комплименты", language: "words" }, { text: "Обнимает меня", language: "touch" },
        { text: "Помогает с делами", language: "acts" }, { text: "Проводит время со мной", language: "time" },
        { text: "Дарит подарки", language: "gifts" }
    ]},
    { question: "Для меня лучше всего проявить любовь через...", answers: [
        { text: "Слова поддержки", language: "words" }, { text: "Физический контакт", language: "touch" },
        { text: "Помощь в делах", language: "acts" }, { text: "Качественное время", language: "time" },
        { text: "Продуманные подарки", language: "gifts" }
    ]},
    { question: "Что делает мой день особенным?", answers: [
        { text: "Любимые слова от партнера", language: "words" }, { text: "Прикосновения и объятия", language: "touch" },
        { text: "Когда партнер помогает мне", language: "acts" }, { text: "Когда мы вместе проводим время", language: "time" },
        { text: "Небольшой подарок", language: "gifts" }
    ]},
    { question: "Я чувствую одиночество, когда...", answers: [
        { text: "Не слышу слов любви", language: "words" }, { text: "Мало физического контакта", language: "touch" },
        { text: "Мне приходится все делать самой", language: "acts" }, { text: "Мы не проводим время вместе", language: "time" },
        { text: "Не получаю знаков внимания", language: "gifts" }
    ]},
    { question: "Мой партнер может показать любовь, если...", answers: [
        { text: "Напишет мне записку", language: "words" }, { text: "Прижмет ко мне", language: "touch" },
        { text: "Сделает что-то за меня", language: "acts" }, { text: "Отменит планы ради меня", language: "time" },
        { text: "Купит что-то, что я давно хотела", language: "gifts" }
    ]}
];
let currentQuizQuestion = 0;
let loveLanguages = { words: 0, touch: 0, acts: 0, time: 0, gifts: 0 };

// Данные для достижений
const allAchievements = [
    { id: 'first_entry', name: 'Первое слово', description: 'Сделать первую запись в журнале', icon: 'fa-book', check: () => journalEntries.length > 0 },
    { id: 'first_task', name: 'Первый шаг', description: 'Выполнить первую задачу', icon: 'fa-check-circle', check: () => [...monthlyTasks, ...weeklyTasks].some(t => t.completed) },
    { id: 'ten_tasks', name: 'Десятка', description: 'Выполнить 10 задач', icon: 'fa-tasks', check: () => [...monthlyTasks, ...weeklyTasks].filter(t => t.completed).length >= 10 },
    { id: 'fifty_tasks', name: 'Полусотня', description: 'Выполнить 50 задач', icon: 'fa-list-check', check: () => [...monthlyTasks, ...weeklyTasks].filter(t => t.completed).length >= 50 },
    { id: 'hundred_entries', name: 'Летописец', description: 'Сделать 100 записей в журнале', icon: 'fa-feather-alt', check: () => journalEntries.length >= 100 },
    { id: 'ten_photos', name: 'Фотограф', description: 'Добавить 10 фотографий', icon: 'fa-camera-retro', check: () => photos.length >= 10 },
    { id: 'first_mood', name: 'В курсе', description: 'Отметить настроение впервые', icon: 'fa-smile-beam', check: () => moodData.length > 0 },
    { id: 'streak_week', name: 'Неделя без пропусков', description: 'Записывать настроение 7 дней подряд', icon: 'fa-fire', check: () => checkMoodStreak(7) },
    { id: 'perfect_month', name: 'Идеальный месяц', description: 'Выполнить все месячные задачи', icon: 'fa-star', check: () => monthlyTasks.length > 0 && monthlyTasks.every(t => t.completed) },
    { id: 'time_master', name: 'Мастер времени', description: 'Накопить 100 часов совместного времени', icon: 'fa-hourglass-half', check: () => totalTime >= 100 * 60 },
    { id: 'love_guru', name: 'Гуру любви', description: 'Пройти тест на языки любви', icon: 'fa-heart', check: () => localStorage.getItem('lud_love_languages') !== null },
    { id: 'bucket_dreamer', name: 'Мечтатель', description: 'Добавить 10 желаний в Bucket List', icon: 'fa-cloud', check: () => bucketList.length >= 10 }
];
let unlockedAchievements = [];


// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log("LUD: DOM загружен, начинаю инициализацию...");
    try {
        // === ИСПРАВЛЕННЫЙ ОБРАБОТЧИК СОБЫТИЙ ===
        const tabButtons = document.querySelectorAll('.tab-btn');
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const tabName = this.getAttribute('data-tab');
                switchTab(tabName, this);
            });
        });

        loadData();
        setDefaultDate();
        updateCountdown();
        renderMonthlyTasks();
        renderWeeklyTasks();
        
        // Первоначальная проверка достижений
        checkAchievements();
        renderHealthIndex();
        renderTopWords();

        console.log("LUD: Инициализация успешно завершена.");
    } catch (e) {
        console.error("LUD: КРИТИЧЕСКАЯ ОШИБКА при инициализации:", e);
        alert("Произошла критическая ошибка при загрузке сайта. Пожалуйста, обновите страницу.");
    }
});

// Загрузка данных
function loadData() {
    console.log("LUD: Загрузка данных из localStorage...");
    try {
        monthlyTasks = JSON.parse(localStorage.getItem('lud_monthly_tasks') || '[]');
        weeklyTasks = JSON.parse(localStorage.getItem('lud_weekly_tasks') || '[]');
        journalEntries = JSON.parse(localStorage.getItem('lud_journal_entries') || '[]');
        memories = JSON.parse(localStorage.getItem('lud_memories') || '[]');
        calendarEvents = JSON.parse(localStorage.getItem('lud_calendar_events') || '[]');
        photos = JSON.parse(localStorage.getItem('lud_photos') || '[]');
        bucketList = JSON.parse(localStorage.getItem('lud_bucket_list') || '[]');
        moodData = JSON.parse(localStorage.getItem('lud_mood_data') || '[]');
        totalTime = parseInt(localStorage.getItem('lud_total_time') || '0');
        
        const savedAchievements = localStorage.getItem('lud_achievements');
        if (savedAchievements) {
            unlockedAchievements = JSON.parse(savedAchievements);
        }
        
        const settings = JSON.parse(localStorage.getItem('lud_settings') || '{}');
        if (settings.partner1Name) document.getElementById('partner1Name').value = settings.partner1Name;
        if (settings.partner2Name) document.getElementById('partner2Name').value = settings.partner2Name;
        if (settings.relationshipDate) document.getElementById('relationshipDate').value = settings.relationshipDate;
        
        const savedTheme = localStorage.getItem('lud_theme') || 'light';
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-theme');
            document.querySelectorAll('.theme-btn').forEach(btn => btn.classList.remove('active'));
            const darkBtn = document.querySelector('.theme-btn[onclick*="dark"]');
            if(darkBtn) darkBtn.classList.add('active');
        }
    } catch (e) {
        console.error("LUD: Ошибка загрузки данных:", e);
    }
}

// Сохранение данных
function saveData() {
    localStorage.setItem('lud_monthly_tasks', JSON.stringify(monthlyTasks));
    localStorage.setItem('lud_weekly_tasks', JSON.stringify(weeklyTasks));
    localStorage.setItem('lud_journal_entries', JSON.stringify(journalEntries));
    localStorage.setItem('lud_memories', JSON.stringify(memories));
    localStorage.setItem('lud_calendar_events', JSON.stringify(calendarEvents));
    localStorage.setItem('lud_photos', JSON.stringify(photos));
    localStorage.setItem('lud_bucket_list', JSON.stringify(bucketList));
    localStorage.setItem('lud_mood_data', JSON.stringify(moodData));
    localStorage.setItem('lud_total_time', totalTime.toString());
    localStorage.setItem('lud_achievements', JSON.stringify(unlockedAchievements));
}

// === ИСПРАВЛЕННАЯ ФУНКЦИЯ ПЕРЕКЛЮЧЕНИЯ ТАБОВ ===
function switchTab(tabName, clickedButton) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
    clickedButton.classList.add('active');
    document.getElementById(tabName + '-tab').classList.add('active');

    switch(tabName) {
        case 'journal': if (document.getElementById('journalEntries').innerHTML === '') renderJournalEntries(); break;
        case 'achievements': if (document.getElementById('achievementsList').innerHTML === '') renderAchievements(); break;
        case 'memory': if (document.getElementById('memoryTimeline').innerHTML === '') renderMemories(); break;
        case 'calendar': if (document.getElementById('calendarGrid').innerHTML === '') renderCalendar(); break;
        case 'gallery': renderPhotos(); break;
        case 'bucket': if (document.getElementById('bucketList').innerHTML === '') { renderBucketList(); updateBucketStats(); } break;
        case 'mood': renderMoodChart(); updateMoodInsights(); break;
        case 'results': updateStats(); break;
        case 'chat': initChat(); break; // НОВЫЙ CASE ДЛЯ ЧАТА
    }
    currentTab = tabName;
}

// Переключение челленджей
function switchChallenge(type) {
    document.querySelectorAll('.challenge-tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    document.getElementById('monthly-challenges').style.display = 'none';
    document.getElementById('weekly-challenges').style.display = 'none';
    document.getElementById('dateNight').style.display = 'none';
    if (type === 'monthly') document.getElementById('monthly-challenges').style.display = 'block';
    else if (type === 'weekly') document.getElementById('weekly-challenges').style.display = 'block';
    else if (type === 'date') document.getElementById('dateNight').style.display = 'block';
    currentChallengeTab = type;
}

// Генератор свиданий
function generateDateNight() {
    const randomIdea = dateIdeas[Math.floor(Math.random() * dateIdeas.length)];
    const ideaElement = document.getElementById('dateIdea');
    if(ideaElement) {
        ideaElement.innerHTML = randomIdea;
        ideaElement.style.animation = 'none';
        setTimeout(() => ideaElement.style.animation = 'fadeIn 0.5s', 10);
    }
}

// === ЗАДАЧИ ===
function addMonthlyTask() {
    const taskText = prompt('Введите новое задание:'); if (taskText && taskText.trim()) {
        monthlyTasks.push({ id: Date.now(), text: taskText.trim(), completed: false });
        saveData(); renderMonthlyTasks(); checkAchievements();
    }
}
function renderMonthlyTasks() {
    const container = document.getElementById('monthlyTasks');
    if(container) container.innerHTML = monthlyTasks.map(task => `
        <div class="task-item ${task.completed ? 'completed' : ''}">
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} onchange="toggleMonthlyTask(${task.id})">
            <span class="task-text">${task.text}</span>
            <button class="task-delete" onclick="deleteMonthlyTask(${task.id})"><i class="fas fa-trash"></i></button>
        </div>
    `).join('');
}
function toggleMonthlyTask(id) { const task = monthlyTasks.find(t => t.id === id); if (task) { task.completed = !task.completed; saveData(); renderMonthlyTasks(); checkAchievements(); } }
function deleteMonthlyTask(id) { if (confirm('Удалить эту задачу?')) { monthlyTasks = monthlyTasks.filter(t => t.id !== id); saveData(); renderMonthlyTasks(); } }

function addWeeklyTask() {
    const taskText = prompt('Введите новое задание:'); if (taskText && taskText.trim()) {
        weeklyTasks.push({ id: Date.now(), text: taskText.trim(), completed: false });
        saveData(); renderWeeklyTasks(); checkAchievements();
    }
}
function renderWeeklyTasks() {
    const container = document.getElementById('weeklyTasks');
    if(container) container.innerHTML = weeklyTasks.map(task => `
        <div class="task-item ${task.completed ? 'completed' : ''}">
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} onchange="toggleWeeklyTask(${task.id})">
            <span class="task-text">${task.text}</span>
            <button class="task-delete" onclick="deleteWeeklyTask(${task.id})"><i class="fas fa-trash"></i></button>
        </div>
    `).join('');
}
function toggleWeeklyTask(id) { const task = weeklyTasks.find(t => t.id === id); if (task) { task.completed = !task.completed; saveData(); renderWeeklyTasks(); checkAchievements(); } }
function deleteWeeklyTask(id) { if (confirm('Удалить эту задачу?')) { weeklyTasks = weeklyTasks.filter(t => t.id !== id); saveData(); renderWeeklyTasks(); } }

// === ЖУРНАЛ ===
function showAddEntryForm() { const form = document.getElementById('entryForm'); if(form) form.style.display = 'block'; }
function hideAddEntryForm() { const form = document.getElementById('entryForm'); if(form) form.style.display = 'none'; }
function setDefaultDate() { const today = new Date().toISOString().split('T')[0]; const dateInput = document.getElementById('entryDate'); if(dateInput) dateInput.value = today; }
function selectMood(mood) { document.getElementById('entryMood').value = mood; document.querySelectorAll('.mood-btn').forEach(btn => btn.classList.remove('selected')); const btn = document.querySelector(`.mood-btn[data-mood="${mood}"]`); if(btn) btn.classList.add('selected'); }
function saveEntry() {
    const text = document.getElementById('entryText').value.trim();
    const category = document.getElementById('entryCategory').value;
    const date = document.getElementById('entryDate').value;
    const mood = parseInt(document.getElementById('entryMood').value);
    if (!text) { alert('Пожалуйста, введите текст записи'); return; }
    const newEntry = { id: Date.now(), text, category, date: date || new Date().toISOString().split('T')[0], mood };
    journalEntries.unshift(newEntry);
    if (category === 'milestone') memories.push({ id: Date.now(), date: date, title: 'Важный момент', description: text });
    saveData(); renderJournalEntries(); renderMemories(); hideAddEntryForm(); checkAchievements();
}
function renderJournalEntries(filteredEntries = null) {
    const container = document.getElementById('journalEntries');
    const entries = filteredEntries || journalEntries;
    if (!container) return;
    if (entries.length === 0) { container.innerHTML = '<p style="text-align: center; color: #999;">Записей пока нет</p>'; return; }
    const categoryLabels = { 'kozyak': 'Косяк 😅', 'gratitude': 'Благодарность 🙏', 'idea': 'Идея 💡', 'milestone': 'Веха 🎯', 'dream': 'Мечта ✨' };
    const moodEmojis = ['', '😢', '😔', '😐', '😊', '😄'];
    container.innerHTML = entries.map(entry => `
        <div class="entry-item ${entry.category}">
            <div class="entry-header">
                <span class="entry-category ${entry.category}">${categoryLabels[entry.category]}</span>
                <span class="entry-date">${formatDate(entry.date)}</span>
            </div>
            <div class="entry-text">${entry.text}</div>
            ${entry.mood ? `<div class="entry-mood">${moodEmojis[entry.mood]}</div>` : ''}
            <button class="entry-delete" onclick="deleteEntry(${entry.id})"><i class="fas fa-trash"></i> Удалить</button>
        </div>
    `).join('');
}
function deleteEntry(id) { if (confirm('Удалить эту запись?')) { journalEntries = journalEntries.filter(e => e.id !== id); saveData(); renderJournalEntries(); } }
function filterEntries() {
    const category = document.getElementById('categoryFilter').value;
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    let filtered = journalEntries;
    if (category !== 'all') filtered = filtered.filter(e => e.category === category);
    if (searchTerm) filtered = filtered.filter(e => e.text.toLowerCase().includes(searchTerm));
    renderJournalEntries(filtered);
}
function searchEntries() { filterEntries(); }

// === ДОСТИЖЕНИЯ ===
function checkMoodStreak(days) { if (moodData.length < days) return false; const sortedMood = [...moodData].sort((a, b) => new Date(b.date) - new Date(a.date)); let streak = 0; for (let i=0; i < sortedMood.length; i++) { const currentDate = new Date(sortedMood[i].date); const prevDate = i > 0 ? new Date(sortedMood[i-1].date) : null; if (prevDate && (currentDate - prevDate) !== 86400000) break; streak++; } return streak >= days; }
function checkAchievements() {
    let newUnlock = false;
    allAchievements.forEach(achievement => {
        if (!unlockedAchievements.includes(achievement.id) && achievement.check()) {
            unlockedAchievements.push(achievement.id); newUnlock = true;
            showAchievementNotification(achievement);
        }
    });
    if (newUnlock) { saveData(); if (document.getElementById('achievements-tab').classList.contains('active')) renderAchievements(); }
}
function showAchievementNotification(achievement) { if (Notification.permission === 'granted') { new Notification('🏆 Новое достижение!', { body: `${achievement.name}: ${achievement.description}` }); } }
function renderAchievements() {
    const container = document.getElementById('achievementsList'); const unlockedCountEl = document.getElementById('unlockedCount'); const totalCountEl = document.getElementById('totalCount');
    container.innerHTML = allAchievements.map(achievement => {
        const isUnlocked = unlockedAchievements.includes(achievement.id);
        return `<div class="achievement-card ${isUnlocked ? 'unlocked' : 'locked'}"><div class="achievement-icon"><i class="fas ${achievement.icon}"></i></div><div class="achievement-title">${achievement.name}</div><div class="achievement-description">${achievement.description}</div></div>`;
    }).join('');
    unlockedCountEl.textContent = unlockedAchievements.length; totalCountEl.textContent = allAchievements.length;
}

// === MEMORY LANE ===
function addMemory() { const title = prompt('Название воспоминания:'); if (!title) return; const description = prompt('Описание:'); if (!description) return; const date = prompt('Дата (ГГГГ-ММ-ДД):', new Date().toISOString().split('T')[0]); memories.push({ id: Date.now(), date: date || new Date().toISOString().split('T')[0], title, description }); saveData(); renderMemories(); }
function renderMemories() {
    const container = document.getElementById('memoryTimeline');
    if (!container) return;
    if (memories.length === 0) { container.innerHTML = '<p style="text-align: center; color: #999;">Воспоминаний пока нет</p>'; return; }
    const sortedMemories = [...memories].sort((a, b) => new Date(b.date) - new Date(a.date));
    container.innerHTML = sortedMemories.map(memory => `
        <div class="memory-item">
            <button class="memory-delete" onclick="deleteMemory(${memory.id})"><i class="fas fa-trash"></i></button>
            <div class="memory-date">${formatDate(memory.date)}</div>
            <div class="memory-title">${memory.title}</div>
            <div class="memory-description">${memory.description}</div>
        </div>
    `).join('');
}
function deleteMemory(id) { if (confirm('Удалить это воспоминание?')) { memories = memories.filter(m => m.id !== id); saveData(); renderMemories(); } }

// === КАЛЕНДАРЬ ===
function renderCalendar() {
    const year = currentMonth.getFullYear(); const month = currentMonth.getMonth();
    const monthEl = document.getElementById('currentMonth'); if(monthEl) monthEl.textContent = currentMonth.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' });
    const firstDay = new Date(year, month, 1).getDay(); const daysInMonth = new Date(year, month + 1, 0).getDate();
    const grid = document.getElementById('calendarGrid'); if(!grid) return;
    grid.innerHTML = ''; const weekDays = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
    weekDays.forEach(day => { const d = document.createElement('div'); d.style.fontWeight = 'bold'; d.style.textAlign = 'center'; d.textContent = day; grid.appendChild(d); });
    for (let i = 0; i < firstDay; i++) grid.appendChild(document.createElement('div'));
    const today = new Date();
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div'); dayElement.className = 'calendar-day'; dayElement.textContent = day;
        const currentDate = new Date(year, month, day); const dateString = currentDate.toISOString().split('T')[0];
        if (calendarEvents.some(e => e.date === dateString)) dayElement.classList.add('has-event');
        if (currentDate.toDateString() === today.toDateString()) dayElement.classList.add('today');
        dayElement.onclick = () => showDayEvents(dateString); grid.appendChild(dayElement);
    }
    renderUpcomingEvents();
}
function previousMonth() { currentMonth.setMonth(currentMonth.getMonth() - 1); renderCalendar(); }
function nextMonth() { currentMonth.setMonth(currentMonth.getMonth() + 1); renderCalendar(); }
function addCalendarEvent() { const date = prompt('Дата события (ГГГГ-ММ-ДД):'); if (!date) return; const title = prompt('Название события:'); if (!title) return; calendarEvents.push({ id: Date.now(), date, title }); saveData(); renderCalendar(); }
function showDayEvents(date) { const events = calendarEvents.filter(e => e.date === date); if (events.length === 0) alert(`На ${formatDate(date)} событий нет`); else alert(`События на ${formatDate(date)}:\n${events.map(e => e.title).join('\n')}`); }
function renderUpcomingEvents() {
    const container = document.getElementById('eventsList'); if (!container) return;
    const today = new Date();
    const upcoming = calendarEvents.filter(e => new Date(e.date) >= today).sort((a, b) => new Date(a.date) - new Date(b.date)).slice(0, 5);
    container.innerHTML = upcoming.length === 0 ? '<p style="color: #999;">Предстоящих событий нет</p>' : upcoming.map(event => `<div class="event-item"><strong>${formatDate(event.date)}</strong> - ${event.title}</div>`).join('');
}

// === ГАЛЕРЕЯ (РАБОТА С ПАПКОЙ) ===
function addPhoto(event) { const file = event.target.files[0]; if (!file) return; const fileExtension = file.name.split('.').pop(); const uniqueFileName = Date.now() + '.' + fileExtension; alert(`ШАГ 1: Скопируйте выбранный файл.\n\nОткуда: ${file.name}\nКуда: C:\\LUD_Website\\photos\\${uniqueFileName}\n\nШАГ 2: После копирования нажмите "ОК" и фото появится в галерее.`); const photo = { id: Date.now(), fileName: uniqueFileName, date: new Date().toISOString().split('T')[0] }; photos.push(photo); saveData(); renderPhotos(); checkAchievements(); }
function renderPhotos() {
    const container = document.getElementById('photoGallery'); if (!container) return; container.innerHTML = ''; if (photos.length === 0) { container.innerHTML = '<p style="text-align: center; color: #999;">Фотографий пока нет</p>'; return; }
    photos.forEach(photo => {
        const photoElement = document.createElement('div'); photoElement.className = 'photo-item';
        const imgElement = document.createElement('img'); imgElement.src = `photos/${photo.fileName}`; imgElement.alt = "Фото";
        imgElement.onerror = function() { this.style.display='none'; const errorDiv = document.createElement('div'); errorDiv.style.display='block'; errorDiv.style.padding='20px'; errorDiv.style.color='#999'; errorDiv.style.textAlign='center'; errorDiv.textContent = `Файл не найден: photos/${photo.fileName}`; this.parentNode.appendChild(errorDiv); };
        photoElement.appendChild(imgElement);
        const deleteButton = document.createElement('button'); deleteButton.className = 'photo-delete'; deleteButton.innerHTML = '<i class="fas fa-trash"></i>'; deleteButton.onclick = () => deletePhoto(photo.id);
        photoElement.appendChild(deleteButton); container.appendChild(photoElement);
    });
}
function deletePhoto(id) { if (confirm('Удалить это фото?')) { const photoToDelete = photos.find(p => p.id === id); if (photoToDelete) alert(`Пожалуйста, удалите файл вручную из папки:\nC:\\LUD_Website\\photos\\${photoToDelete.fileName}`); photos = photos.filter(p => p.id !== id); saveData(); renderPhotos(); } }

// === БУТЫЛКА ===
function writeBottleMessage() { const message = prompt('Напишите ваше тайное сообщение:'); if (!message) return; localStorage.setItem('lud_bottle_message', message); localStorage.setItem('lud_bottle_date', new Date().toISOString()); const msgEl = document.getElementById('bottleMessage'); if(msgEl) msgEl.innerHTML = `<p style="color: #4caf50;">✅ Сообщение отправлено в море!</p><p style="font-size: 12px; margin-top: 10px;">Оно появится, когда партнер откроет бутылку</p>`; }
function openBottle() { const message = localStorage.getItem('lud_bottle_message'); const date = localStorage.getItem('lud_bottle_date'); const msgEl = document.getElementById('bottleMessage'); if(!msgEl) return; if (!message) { msgEl.innerHTML = '<p>В бутылке пока нет сообщений</p>'; return; } const messageDate = date ? formatDate(date.split('T')[0]) : 'неизвестно'; msgEl.innerHTML = `<p style="font-style: italic; color: #d4a5a5;">"${message}"</p><p style="font-size: 12px; margin-top: 10px;">Отправлено: ${messageDate}</p><button onclick="clearBottle()" style="margin-top: 15px; padding: 5px 10px; background: #ff5252; color: white; border: none; border-radius: 5px; cursor: pointer;">Выбросить бутылку</button>`; }
function clearBottle() { if (confirm('Выбросить бутылку в море?')) { localStorage.removeItem('lud_bottle_message'); localStorage.removeItem('lud_bottle_date'); const msgEl = document.getElementById('bottleMessage'); if(msgEl) msgEl.innerHTML = '<p>Напишите тайное сообщение для своей любимой(ого)</p>'; } }

// === LOVE LANGUAGES ===
function startLoveQuiz() { currentQuizQuestion = 0; loveLanguages = { words: 0, touch: 0, acts: 0, time: 0, gifts: 0 }; const quizEl = document.getElementById('love-quiz'); const contentEl = document.getElementById('quizContent'); const resultsEl = document.getElementById('loveResults'); if(quizEl) quizEl.style.display = 'none'; if(contentEl) contentEl.style.display = 'block'; if(resultsEl) resultsEl.style.display = 'none'; showQuizQuestion(); checkAchievements(); }
function showQuizQuestion() { if (currentQuizQuestion >= loveQuizQuestions.length) { showLoveResults(); return; } const question = loveQuizQuestions[currentQuizQuestion]; const qEl = document.getElementById('quizQuestion'); const aEl = document.getElementById('quizAnswers'); const pEl = document.getElementById('quizProgress'); if(qEl) qEl.textContent = question.question; if(aEl) aEl.innerHTML = question.answers.map((answer, index) => `<div class="quiz-answer" onclick="answerQuizQuestion('${answer.language}')">${answer.text}</div>`).join(''); if(pEl) pEl.textContent = `Вопрос ${currentQuizQuestion + 1} из ${loveQuizQuestions.length}`; }
function answerQuizQuestion(language) { loveLanguages[language]++; currentQuizQuestion++; showQuizQuestion(); }
function showLoveResults() { const contentEl = document.getElementById('quizContent'); const resultsEl = document.getElementById('loveResults'); if(contentEl) contentEl.style.display = 'none'; if(resultsEl) resultsEl.style.display = 'block'; const sortedLanguages = Object.entries(loveLanguages).sort((a, b) => b[1] - a[1]); const languageNames = { words: 'Слова подтверждения', touch: 'Прикосновения', acts: 'Помощь', time: 'Качественное время', gifts: 'Подарки' }; const languageDescriptions = { words: 'Любовь через слова', touch: 'Любовь через физический контакт', acts: 'Любовь через действия', time: 'Любовь через время', gifts: 'Любовь через подарки' }; const chartHtml = sortedLanguages.map(([lang, score]) => { const percentage = (score / loveQuizQuestions.length) * 100; return `<div class="love-bar"><div class="love-label"><span>${languageNames[lang]}</span><span>${Math.round(percentage)}%</span></div><div class="love-progress"><div class="love-fill" style="width: ${percentage}%"></div></div></div>`; }).join(''); const chartEl = document.getElementById('loveChart'); const descEl = document.getElementById('loveDescription'); if(chartEl) chartEl.innerHTML = chartHtml; if(descEl) { const primaryLanguage = sortedLanguages[0][0]; descEl.innerHTML = `<h4>Ваш основной язык любви: ${languageNames[primaryLanguage]}</h4><p>${languageDescriptions[primaryLanguage]}</p><p style="margin-top: 15px;">Запомните это и используйте, чтобы показать свою любовь!</p>`; } localStorage.setItem('lud_love_languages', JSON.stringify(loveLanguages)); }

// === BUCKET LIST ===
function addBucketItem() { const text = prompt('Добавьте мечту или цель:'); if (!text) return; bucketList.push({ id: Date.now(), text, completed: false, date: new Date().toISOString().split('T')[0] }); saveData(); renderBucketList(); checkAchievements(); }
function renderBucketList() {
    const container = document.getElementById('bucketList'); if (!container) return;
    if (bucketList.length === 0) { container.innerHTML = '<p style="text-align: center; color: #999;">Мечт пока нет</p>'; updateBucketStats(); return; }
    container.innerHTML = bucketList.map(item => `
        <div class="bucket-item ${item.completed ? 'completed' : ''}">
            <input type="checkbox" class="bucket-checkbox" ${item.completed ? 'checked' : ''} onchange="toggleBucketItem(${item.id})">
            <span class="bucket-text">${item.text}</span>
            <button class="bucket-delete" onclick="deleteBucketItem(${item.id})"><i class="fas fa-trash"></i></button>
        </div>
    `).join('');
    updateBucketStats();
}
function toggleBucketItem(id) { const item = bucketList.find(i => i.id === id); if (item) { item.completed = !item.completed; saveData(); renderBucketList(); } }
function deleteBucketItem(id) { if (confirm('Удалить эту мечту?')) { bucketList = bucketList.filter(i => i.id !== id); saveData(); renderBucketList(); } }
function updateBucketStats() { const total = bucketList.length; const completed = bucketList.filter(i => i.completed).length; const progress = total > 0 ? Math.round((completed / total) * 100) : 0; const totalEl = document.getElementById('totalBucket'); const completedEl = document.getElementById('completedBucket'); const progressEl = document.getElementById('bucketProgress'); if(totalEl) totalEl.textContent = total; if(completedEl) completedEl.textContent = completed; if(progressEl) progressEl.textContent = progress + '%'; }

// === НАСТРОЕНИЕ ===
function saveTodayMood(mood) { const today = new Date().toISOString().split('T')[0]; const existingIndex = moodData.findIndex(m => m.date === today); if (existingIndex !== -1) moodData[existingIndex].mood = mood; else moodData.push({ date: today, mood }); saveData(); renderMoodChart(); updateMoodInsights(); checkAchievements(); alert('Настроение сохранено! Спасибо, что поделились своими чувствами ❤️'); }
function renderMoodChart() { const canvas = document.getElementById('moodCanvas'); if (!canvas) return; const ctx = canvas.getContext('2d'); const width = canvas.width; const height = canvas.height; ctx.clearRect(0, 0, width, height); const today = new Date(); const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000); const recentMood = moodData.filter(m => new Date(m.date) >= thirtyDaysAgo); if (recentMood.length === 0) { ctx.fillStyle = '#999'; ctx.font = '14px Arial'; ctx.textAlign = 'center'; ctx.fillText('Данных о настроении пока нет', width / 2, height / 2); return; } const padding = 40; const graphWidth = width - padding * 2; const graphHeight = height - padding * 2; ctx.strokeStyle = '#ddd'; ctx.beginPath(); ctx.moveTo(padding, padding); ctx.lineTo(padding, height - padding); ctx.lineTo(width - padding, height - padding); ctx.stroke(); ctx.strokeStyle = '#d4a5a5'; ctx.fillStyle = '#d4a5a5'; ctx.lineWidth = 2; const xStep = graphWidth / (recentMood.length - 1 || 1); ctx.beginPath(); recentMood.forEach((mood, index) => { const x = padding + index * xStep; const y = height - padding - (mood.mood / 5) * graphHeight; if (index === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }); ctx.stroke(); recentMood.forEach((mood, index) => { const x = padding + index * xStep; const y = height - padding - (mood.mood / 5) * graphHeight; ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill(); }); }
function updateMoodInsights() { const container = document.getElementById('moodInsights'); if (!container) return; if (moodData.length === 0) { container.innerHTML = '<p>Начните отслеживать настроение, чтобы увидеть инсайты</p>'; return; } const avgMood = moodData.reduce((sum, m) => sum + m.mood, 0) / moodData.length; const moodEmojis = ['', '😢', '😔', '😐', '😊', '😄']; let trend = 'стабильное'; if (moodData.length >= 14) { const recentMood = moodData.slice(-7); const olderMood = moodData.slice(-14, -7); const recentAvg = recentMood.reduce((sum, m) => sum + m.mood, 0) / recentMood.length; const olderAvg = olderMood.reduce((sum, m) => sum + m.mood, 0) / olderMood.length; if (recentAvg > olderAvg + 0.5) trend = 'улучшается'; else if (recentAvg < olderAvg - 0.5) trend = 'ухудшается'; } container.innerHTML = `<p><strong>Среднее настроение:</strong> ${moodEmojis[Math.round(avgMood)]} (${avgMood.toFixed(1)}/5)</p><p><strong>Тренд:</strong> ${trend}</p><p><strong>Дней с записями:</strong> ${moodData.length}</p><p style="margin-top: 10px;">Продолжайте делиться своими чувствами - это помогает лучше понимать друг друга!</p>`; }

// === НОВЫЕ ФУНКЦИИ MVP 1.0 ===
function calculateHealthIndex() { const totalTasks = monthlyTasks.length + weeklyTasks.length; const completedTasks = [...monthlyTasks, ...weeklyTasks].filter(t => t.completed).length; const taskScore = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0; const avgMood = moodData.length > 0 ? moodData.reduce((s, m) => s + m.mood, 0) / moodData.length : 3; const moodScore = (avgMood / 5) * 100; const timeScore = Math.min((totalTime / 60) / 10, 100); const finalScore = (taskScore * 0.4 + moodScore * 0.4 + timeScore * 0.2); return Math.round(finalScore); }
function renderHealthIndex() { const index = calculateHealthIndex(); const barFill = document.getElementById('healthIndexFill'); const valueEl = document.getElementById('healthIndexValue'); const descEl = document.getElementById('healthIndexDescription'); const headerEl = document.getElementById('headerHealthIndex'); if (barFill) barFill.style.width = `${index}%`; if (valueEl) valueEl.textContent = `${index} / 100`; if (headerEl) headerEl.textContent = index; let description = ''; if (index >= 80) description = 'Отлично! Ваши отношения в прекрасной форме. ❤️'; else if (index >= 60) description = 'Хорошо! Есть что улучшить, но в целом все здорово. 💪'; else if (index >= 40) description = 'Нормально. Обратите внимание на слабые места. 🤔'; else description = 'Требует внимания. Важно больше работать над отношениями. 🙏'; if (descEl) descEl.textContent = description; }
function generateTopWords() { const allText = journalEntries.map(e => e.text).join(' ').toLowerCase(); const words = allText.match(/[\u0400-\u04FF]+|[a-zA-Z]+/g) || []; const stopWords = ['и', 'в', 'не', 'на', 'я', 'мы', 'с', 'что', 'а', 'по', 'как', 'но', 'вы', 'для', 'меня', 'это', 'к', 'у', 'же', 'от', 'из', 'за', 'то', 'было', 'быть', 'всё', 'она', 'он', 'они', 'его', 'ее', 'их', 'был', 'была', 'о', 'только', 'ещё', 'уже', 'очень', 'так', 'также', 'когда', 'даже', 'потом', 'если', 'или', 'ни', 'же', 'вот', 'тот', 'где', 'все', 'такой', 'этот', 'один', 'мы', 'вас', 'наш', 'мой', 'твой', 'свой', 'сам', 'самый', 'каждый', 'каждая', 'каждое']; const wordCount = {}; words.forEach(word => { if (word.length > 2 && !stopWords.includes(word)) { wordCount[word] = (wordCount[word] || 0) + 1; } }); const sortedWords = Object.entries(wordCount).sort((a, b) => b[1] - a[1]).slice(0, 10); return sortedWords; }
function renderTopWords() { const container = document.getElementById('topWordsList'); const topWords = generateTopWords(); if (!container) return; if (topWords.length === 0) { container.innerHTML = '<p style="color: #999; text-align: center;">Записей в журнале пока мало для анализа.</p>'; return; } const maxCount = topWords[0][1]; container.innerHTML = topWords.map(([word, count]) => { const fontSize = 14 + (count / maxCount) * 10; return `<span class="top-word" style="font-size: ${fontSize}px;">${word}</span>`; }).join(''); }
function switchTheme(themeName) { if (themeName === 'dark') { document.body.classList.add('dark-theme'); } else { document.body.classList.remove('dark-theme'); } localStorage.setItem('lud_theme', themeName); document.querySelectorAll('.theme-btn').forEach(btn => btn.classList.remove('active')); event.target.closest('.theme-btn').classList.add('active'); }
function requestNotificationPermission() { if ('Notification' in window) { Notification.requestPermission().then(permission => { const btn = document.getElementById('notificationBtn'); if (permission === 'granted') { if(btn) { btn.innerHTML = '<i class="fas fa-bell-slash"></i> Отключить уведомления'; btn.onclick = () => {}; } showNotification('Уведомления включены!', 'Теперь LUD может присылать вам напоминания.'); } else { if(btn) btn.textContent = 'Уведомления запрещены'; } }); } else { alert('Ваш браузер не поддерживает уведомления.'); } }
function showNotification(title, body) { if (Notification.permission === 'granted') { new Notification(title, { body: body }); } }

// === ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ===
function formatDate(dateString) { const date = new Date(dateString); const options = { day: 'numeric', month: 'long', year: 'numeric' }; return date.toLocaleDateString('ru-RU', options); }
function addTime() { const hours = parseInt(document.getElementById('hoursInput').value) || 0; const minutes = parseInt(document.getElementById('minutesInput').value) || 0; if (hours === 0 && minutes === 0) { alert('Пожалуйста, введите время'); return; } totalTime += hours * 60 + minutes; saveData(); updateTimeDisplay(); checkAchievements(); const hInput = document.getElementById('hoursInput'); const mInput = document.getElementById('minutesInput'); if(hInput) hInput.value = ''; if(mInput) mInput.value = ''; }
function updateTimeDisplay() { const hours = Math.floor(totalTime / 60); const minutes = totalTime % 60; const display = `Общее время: ${hours}ч ${minutes}м`; const timeDisplayEl = document.getElementById('timeDisplay'); if(timeDisplayEl) timeDisplayEl.textContent = display; const totalHoursEl = document.getElementById('totalHours'); if(totalHoursEl) totalHoursEl.textContent = `${hours}ч ${minutes}м`; }
function updateCountdown() { const settings = JSON.parse(localStorage.getItem('lud_settings') || '{}'); if (!settings.relationshipDate) return; const startDate = new Date(settings.relationshipDate); const today = new Date(); const daysTogether = Math.floor((today - startDate) / (1000 * 60 * 60 * 24)); const nextAnniversary = new Date(startDate); nextAnniversary.setFullYear(today.getFullYear()); if (nextAnniversary < today) nextAnniversary.setFullYear(today.getFullYear() + 1); const daysToAnniversary = Math.floor((nextAnniversary - today) / (1000 * 60 * 60 * 24)); let countdownText = ''; if (daysToAnniversary === 0) countdownText = '🎉 Сегодня годовщина!'; else if (daysToAnniversary <= 7) countdownText = `💝 Через ${daysToAnniversary} дней годовщина!`; else countdownText = `❤️ Вместе ${daysTogether} дней`; const countdownTextEl = document.getElementById('countdownText'); if(countdownTextEl) countdownTextEl.textContent = countdownText; }
function updateStats() {
    const completedMonthly = monthlyTasks.filter(t => t.completed).length; const completedWeekly = weeklyTasks.filter(t => t.completed).length; const totalCompleted = completedMonthly + completedWeekly;
    const completedTasksEl = document.getElementById('completedTasks'); if(completedTasksEl) completedTasksEl.textContent = totalCompleted;
    const totalEntriesEl = document.getElementById('totalEntries'); if(totalEntriesEl) totalEntriesEl.textContent = journalEntries.length;
    const totalPhotosEl = document.getElementById('totalPhotos'); if(totalPhotosEl) totalPhotosEl.textContent = photos.length;
    const totalMemoriesEl = document.getElementById('totalMemories'); if(totalMemoriesEl) totalMemoriesEl.textContent = memories.length;
    if (moodData.length > 0) { const avgMood = moodData.reduce((sum, m) => sum + m.mood, 0) / moodData.length; const moodEmojis = ['', '😢', '😔', '😐', '😊', '😄']; const avgMoodEl = document.getElementById('avgMood'); if(avgMoodEl) avgMoodEl.textContent = moodEmojis[Math.round(avgMood)]; }
    renderHealthIndex(); renderTopWords(); renderMonthlyResults();
}
function renderMonthlyResults() { const container = document.getElementById('monthlyResults'); if (!container) return; const completedMonthly = monthlyTasks.filter(t => t.completed).length; const totalMonthly = monthlyTasks.length; const monthlyProgress = totalMonthly > 0 ? Math.round((completedMonthly / totalMonthly) * 100) : 0; const completedWeekly = weeklyTasks.filter(t => t.completed).length; const totalWeekly = weeklyTasks.length; const weeklyProgress = totalWeekly > 0 ? Math.round((completedWeekly / totalWeekly) * 100) : 0; const categoryStats = { kozyak: journalEntries.filter(e => e.category === 'kozyak').length, gratitude: journalEntries.filter(e => e.category === 'gratitude').length, idea: journalEntries.filter(e => e.category === 'idea').length, milestone: journalEntries.filter(e => e.category === 'milestone').length, dream: journalEntries.filter(e => e.category === 'dream').length }; container.innerHTML = `<div class="results-summary"><h3>Прогресс выполнения</h3><div style="margin: 15px 0;"><p><strong>Месячные задачи:</strong> ${completedMonthly}/${totalMonthly} (${monthlyProgress}%)</p><div style="background: #e0e0e0; border-radius: 10px; height: 20px; margin-top: 5px;"><div style="background: #d4a5a5; width: ${monthlyProgress}%; height: 100%; border-radius: 10px; transition: width 0.3s;"></div></div></div><div style="margin: 15px 0;"><p><strong>Недельные задачи:</strong> ${completedWeekly}/${totalWeekly} (${weeklyProgress}%)</p><div style="background: #e0e0e0; border-radius: 10px; height: 20px; margin-top: 5px;"><div style="background: #c19696; width: ${weeklyProgress}%; height: 100%; border-radius: 10px; transition: width 0.3s;"></div></div></div></div><div class="results-summary" style="margin-top: 20px;"><h3>Статистика по категориям</h3><p>Косяки: ${categoryStats.kozyak} 😅</p><p>Благодарности: ${categoryStats.gratitude} 🙏</p><p>Идеи: ${categoryStats.idea} 💡</p><p>Вехи отношений: ${categoryStats.milestone} 🎯</p><p>Мечты: ${categoryStats.dream} ✨</p></div>`; }
function exportData() { const data = { monthlyTasks, weeklyTasks, journalEntries, memories, calendarEvents, photos, bucketList, moodData, totalTime, achievements: unlockedAchievements, exportDate: new Date().toISOString() }; const dataStr = JSON.stringify(data, null, 2); const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr); const exportFileDefaultName = `LUD_backup_${new Date().toISOString().split('T')[0]}.json`; const linkElement = document.createElement('a'); linkElement.setAttribute('href', dataUri); linkElement.setAttribute('download', exportFileDefaultName); linkElement.click(); }
function saveBasicSettings() { const settings = { partner1Name: document.getElementById('partner1Name').value, partner2Name: document.getElementById('partner2Name').value, relationshipDate: document.getElementById('relationshipDate').value }; localStorage.setItem('lud_settings', JSON.stringify(settings)); updateCountdown(); alert('Настройки сохранены!'); }
function changePassword() { const currentPassword = document.getElementById('currentPassword').value; const newPassword = document.getElementById('newPassword').value; const confirmPassword = document.getElementById('confirmPassword').value; const messageDiv = document.getElementById('passwordMessage'); const savedPassword = localStorage.getItem('lud_password') || 'LUD2024'; if (currentPassword !== savedPassword) { if(messageDiv) { messageDiv.textContent = '❌ Неверный текущий пароль'; messageDiv.className = 'message error'; } return; } if (newPassword.length < 4) { if(messageDiv) { messageDiv.textContent = '❌ Новый пароль должен содержать минимум 4 символа'; messageDiv.className = 'message error'; } return; } if (newPassword !== confirmPassword) { if(messageDiv) { messageDiv.textContent = '❌ Пароли не совпадают'; messageDiv.className = 'message error'; } return; } localStorage.setItem('lud_password', newPassword); if(messageDiv) { messageDiv.textContent = '✅ Пароль успешно изменен!'; messageDiv.className = 'message success'; } const cp = document.getElementById('currentPassword'); const np = document.getElementById('newPassword'); const cf = document.getElementById('confirmPassword'); if(cp) cp.value = ''; if(np) np.value = ''; if(cf) cf.value = ''; }
function clearAllData() { if (confirm('Вы уверены, что хотите удалить все данные? Это действие невозможно отменить!')) { if (confirm('Последний шанс! Все данные будут безвозвратно утеряны.')) { localStorage.clear(); location.reload(); } } }
function logout() { 
    if (confirm('Выйти из системы?')) { 
        if (chatPollingInterval) {
            clearInterval(chatPollingInterval);
        }
        sessionStorage.removeItem('lud_logged_in'); 
        sessionStorage.removeItem('telegram_id'); 
        sessionStorage.removeItem('partner_id');
        window.location.href = 'login.html'; 
    } 
}

// Горячие клавиши
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.key === 's') { e.preventDefault(); const entryForm = document.getElementById('entryForm'); if (entryForm && entryForm.style.display !== 'none') saveEntry(); }
    if (e.key === 'Escape') hideAddEntryForm();
});

console.log("LUD: Скрипт полностью загружен и готов к работе.");


// ===== ФУНКЦИИ ДЛЯ ЧАТА =====

// Глобальные переменные для чата
let chatMessages = [];
let partnerId = null;
let currentUserId = null;
let chatPollingInterval = null;

// Инициализация чата при переключении на вкладку
function initChat() {
    currentUserId = sessionStorage.getItem('telegram_id');
    partnerId = sessionStorage.getItem('partner_id');
    
    const statusText = document.getElementById('statusText');
    const messagesContainer = document.getElementById('chatMessages');

    if (!currentUserId || !partnerId) {
        if (statusText) statusText.textContent = 'Чат недоступен: партнер не привязан';
        if (messagesContainer) messagesContainer.innerHTML = '<div class="system-message">Для использования чата войдите через Telegram и привяжите партнера.</div>';
        return;
    }
    
    loadChatMessages();
    renderChatMessages();
    updatePartnerStatus(true); // Первоначальное обновление статуса
    
    // Запускаем периодическую проверку новых сообщений
    if (chatPollingInterval) clearInterval(chatPollingInterval);
    chatPollingInterval = setInterval(() => {
        checkNewMessages();
        updatePartnerStatus(); // Обновляем статус каждые 5 секунд
    }, 5000);
}

// Загрузка сообщений из localStorage
function loadChatMessages() {
    const chatKey = `chat_${Math.min(currentUserId, partnerId)}_${Math.max(currentUserId, partnerId)}`;
    const saved = localStorage.getItem(chatKey);
    chatMessages = saved ? JSON.parse(saved) : [];
}

// Сохранение сообщений в localStorage
function saveChatMessages() {
    const chatKey = `chat_${Math.min(currentUserId, partnerId)}_${Math.max(currentUserId, partnerId)}`;
    localStorage.setItem(chatKey, JSON.stringify(chatMessages));
}

// Отправка текстового сообщения
function sendMessage() {
    const input = document.getElementById('messageInput');
    const text = input.value.trim();
    
    if (!text) return;
    
    const message = {
        id: Date.now(),
        sender: currentUserId,
        text: text,
        timestamp: new Date().toISOString(),
        type: 'text'
    };
    
    addMessageToChat(message);
    input.value = '';
}

// Отправка любовной записки
function sendLoveNote() {
    const loveNotes = [
        'Ты делаешь мой мир ярче ✨',
        'С каждым днем я люблю тебя все сильнее ❤️',
        'Ты мое счастье 🌈',
        'Спасибо, что ты есть в моей жизни 🙏',
        'Ты лучшее, что со мной случилось 💕',
        'Мы - идеальная пара 👫',
        'Твоя улыбка освещает мой день 😊',
        'С тобой я чувствую себя как дома 🏡',
        'Ты моя суперсила 💪',
        'Обнимаю тебя мысленно 🤗'
    ];
    
    const note = loveNotes[Math.floor(Math.random() * loveNotes.length)];
    const message = {
        id: Date.now(),
        sender: currentUserId,
        text: note,
        timestamp: new Date().toISOString(),
        type: 'love-note'
    };
    
    addMessageToChat(message);
}

// Добавление эмодзи в поле ввода
function addEmoji() {
    const emojis = ['❤️', '😘', '🥰', '😍', '💕', '🌹', '💑', '💏', '😊', '🎉', '🥳', '😎'];
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    const input = document.getElementById('messageInput');
    input.value += emoji;
    input.focus();
}

// Прикрепление файла (изображения)
function attachFile() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
        const file = e.target.files[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const message = {
                    id: Date.now(),
                    sender: currentUserId,
                    text: file.name,
                    image: e.target.result, // Сохраняем как DataURL
                    timestamp: new Date().toISOString(),
                    type: 'image'
                };
                addMessageToChat(message);
            };
            reader.readAsDataURL(file);
        } else {
            alert('Пожалуйста, выберите файл изображения.');
        }
    };
    input.click();
}

// Универсальная функция добавления сообщения
function addMessageToChat(message) {
    chatMessages.push(message);
    saveChatMessages();
    renderChatMessages();
    
    // В реальном приложении здесь была бы отправка на сервер
    console.log('Сообщение отправлено:', message);
}

// Отрисовка всех сообщений в чате
function renderChatMessages() {
    const container = document.getElementById('chatMessages');
    if (!container) return;
    
    container.innerHTML = chatMessages.map(msg => {
        const isSent = msg.sender === currentUserId;
        const time = new Date(msg.timestamp).toLocaleTimeString('ru-RU', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        
        let messageContent = '';
        if (msg.type === 'image') {
            messageContent = `<img src="${msg.image}" alt="${msg.text}"><div>${msg.text}</div>`;
        } else {
            messageContent = `<div>${msg.text}</div>`;
        }
        
        return `
            <div class="message ${isSent ? 'sent' : 'received'} ${msg.type}">
                ${messageContent}
                <span class="message-time">${time}</span>
            </div>
        `;
    }).join('');
    
    // Прокрутка чата вниз
    container.scrollTop = container.scrollHeight;
}

// Проверка новых сообщений (имитация реального времени)
function checkNewMessages() {
    const chatKey = `chat_${Math.min(currentUserId, partnerId)}_${Math.max(currentUserId, partnerId)}`;
    const savedMessages = JSON.parse(localStorage.getItem(chatKey) || '[]');
    
    if (savedMessages.length > chatMessages.length) {
        const newMessages = savedMessages.slice(chatMessages.length);
        chatMessages = savedMessages;
        renderChatMessages();
        
        // Показываем уведомление в браузере, если есть новые сообщения от партнера
        newMessages.forEach(msg => {
            if (msg.sender !== currentUserId && Notification.permission === 'granted') {
                new Notification('Новое сообщение в LUD ❤️', {
                    body: msg.text,
                    icon: 'https://i.imgur.com/KmFzCqA.png' // Иконка сердца
                });
            }
        });
    }
}

// Обновление статуса партнера (имитация)
function updatePartnerStatus(isInitial = false) {
    const statusIndicator = document.querySelector('.status-indicator');
    const statusText = document.getElementById('statusText');
    
    if (!statusIndicator || !statusText) return;

    // Имитация: партнер онлайн с 20% вероятностью
    const isOnline = Math.random() > 0.8;

    if (isOnline) {
        statusIndicator.classList.add('online');
        statusIndicator.classList.remove('offline');
        statusText.textContent = 'Партнер в сети';
    } else {
        statusIndicator.classList.remove('online');
        statusIndicator.classList.add('offline');
        statusText.textContent = 'Партнер не в сети';
    }
}

// Обработка нажатия Enter в поле ввода
function handleMessageKeyPress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}