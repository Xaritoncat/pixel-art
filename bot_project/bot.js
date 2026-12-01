const BOT_TOKEN = "9151944848:AAH7LttpZXVPJL6kQ62LzGalCRCOk83BIXA"; 
const CHAT_ID = 5473257802; 

const sendBtn = document.getElementById('sendBtn');

sendBtn.addEventListener('click', async () => {
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;

    if (!name || !phone) {
        alert('Пожалуйста, заполните все поля!');
        return;
    }

    const text = `🔥 Новая заявка!\n\n👤 Имя: ${name}\n📞 Телефон: ${phone}`;
    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: text
            })
        });

        // Вот тут мы получаем ответ от Телеграма (успешный или с ошибкой)
        const data = await response.json();

        if (response.ok) {
            alert('Успех! Заявка отправлена в Телеграм.');
            document.getElementById('name').value = '';
            document.getElementById('phone').value = '';
        } else {
            // Если ошибка - показываем точную причину
            console.error("ОШИБКА ОТ ТЕЛЕГРАМА:", data);
            alert('Ошибка Телеграма: ' + data.description);
        }
    } catch (error) {
        console.error('Ошибка сети:', error);
        alert('Ошибка сети. Проверь VPN.');
    }
});