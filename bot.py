<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>LUD - Вход через Telegram</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body class="login-body">
    <div class="login-container">
        <div class="login-box">
            <div class="login-header">
                <i class="fas fa-robot"></i>
                <h1>LUD</h1>
                <p>Вход через Telegram</p>
            </div>
            
            <div id="loginForm" class="auth-form">
                <h2>Привет!</h2>
                <p style="text-align: center; color: #666; margin-bottom: 20px;">
                    Для безопасности мы используем вход через Telegram.<br>
                    Это быстро и не требует пароля.
                </p>
                <div class="telegram-info">
                    <i class="fab fa-telegram-plane"></i>
                    <p>1. Перейдите в Telegram и найдите бота <strong>@LUD_Official_Bot</strong></p>
                    <p>2. Нажмите кнопку "🔐 Войти в LUD" или отправьте команду /login</p>
                    <p>3. Нажмите на полученную "магическую ссылку"</p>
                </div>
                <div id="loginStatus" class="status-message"></div>
            </div>
        </div>
    </div>
    
    <script>
        const API_URL = 'http://localhost:3000'; // Адрес вашего бэкенда

        // Функция для получения параметров из URL
        function getParameterByName(name, url = window.location.href) {
            name = name.replace(/[\[\]]/g, '\\$&');
            var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
                results = regex.exec(url);
            if (!results) return null;
            if (!results[2]) return '';
            return decodeURIComponent(results[2].replace(/\+/g, ' '));
        }

        // Проверяем, есть ли токен в URL
        const token = getParameterByName('token');
        const statusDiv = document.getElementById('loginStatus');

        if (token) {
            statusDiv.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Проверяем ссылку...';
            
            fetch(`${API_URL}/api/login-by-token`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token: token })
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    // Сохраняем токен в sessionStorage для использования на других страницах
                    sessionStorage.setItem('lud_token', token);
                    statusDiv.innerHTML = '<i class="fas fa-check-circle" style="color: #4CAF50;"></i> Вход успешен! Перенаправляем...';
                    setTimeout(() => {
                        window.location.href = 'index.html';
                    }, 1500);
                } else {
                    statusDiv.innerHTML = `<i class="fas fa-exclamation-circle" style="color: #f44336;"></i> Ошибка: ${data.message}`;
                }
            })
            .catch(error => {
                statusDiv.innerHTML = '<i class="fas fa-exclamation-circle" style="color: #f44336;"></i> Не удалось связаться с сервером. Проверьте, что бэкенд запущен.';
            });
        } else {
            statusDiv.innerHTML = '<i class="fas fa-info-circle"></i> Ожидание ссылки для входа...';
        }
    </script>
</body>
</html>