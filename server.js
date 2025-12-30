const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const PORT = 3000;

// --- ПОДКЛЮЧЕНИЕ К БАЗЕ ДАННЫХ ---
// ВАШИ ДАННЫЕ ВСТАВЛЕНЫ ЗДЕСЬ
const dbUser = 'LUD-Data';
const dbPassword = 'btbPwbsDAbYrU90o';
const dbCluster = 'cluster0.4lq6ou4';

const connectionString = `mongodb+srv://${dbUser}:${dbPassword}@${dbCluster}.mongodb.net/lud_database?retryWrites=true&w=majority`;

mongoose.connect(connectionString)
  .then(() => console.log('Успешно подключились к MongoDB!'))
  .catch(err => console.error('Ошибка подключения к MongoDB:', err));

// Middleware
app.use(express.json());
app.use(express.static(__dirname));

// --- МОДЕЛИ ДАННЫХ ---
const UserSchema = new mongoose.Schema({
    telegramId: { type: String, required: true, unique: true },
    firstName: String,
    lastName: String,
    username: String,
    partnerId: { type: String, default: null },
    createdAt: { type: Date, default: Date.now }
});
const User = mongoose.model('User', UserSchema);

// --- API МАРШРУТЫ ---

// 1. Эндпоинт для авторизации/регистрации через Telegram
// Фронтенд будет присылать сюда данные от виджета
app.post('/api/auth/telegram', async (req, res) => {
    try {
        const { id, first_name, last_name, username } = req.body;

        let user = await User.findOne({ telegramId: id.toString() });

        if (!user) {
            // Если пользователя нет, создаем нового
            user = new User({
                telegramId: id.toString(),
                firstName: first_name,
                lastName: last_name,
                username: username
            });
            await user.save();
        }

        res.status(200).json({
            message: 'Пользователь найден или создан',
            user: {
                telegramId: user.telegramId,
                partnerId: user.partnerId
            }
        });

    } catch (error) {
        res.status(500).json({ message: 'Ошибка сервера при авторизации', error: error.message });
    }
});

// 2. Эндпоинт для привязки партнера
app.post('/api/auth/link-partner', async (req, res) => {
    try {
        const { myTelegramId, partnerCode } = req.body;

        if (!partnerCode || !partnerCode.startsWith('LUD-')) {
            return res.status(400).json({ message: 'Неверный формат кода партнера.' });
        }

        // Расшифровываем ID партнера
        const partnerTelegramId = atob(partnerCode.substring(4).toLowerCase());

        // Находим обоих пользователей в базе
        const me = await User.findOne({ telegramId: myTelegramId });
        const partner = await User.findOne({ telegramId: partnerTelegramId });

        if (!me || !partner) {
            return res.status(404).json({ message: 'Один из пользователей не найден.' });
        }

        // Устанавливаем двустороннюю связь
        me.partnerId = partnerTelegramId;
        partner.partnerId = myTelegramId;

        await me.save();
        await partner.save();

        res.status(200).json({ message: 'Партнер успешно привязан!', partnerId: partnerTelegramId });

    } catch (error) {
        res.status(500).json({ message: 'Ошибка при привязке партнера', error: error.message });
    }
});


app.get('/api/status', (req, res) => {
  res.json({ message: 'Бэкенд LUD готов к работе!', status: 'OK' });
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
  console.log(`Откройте в браузере: http://localhost:${PORT}/login.html`);
});