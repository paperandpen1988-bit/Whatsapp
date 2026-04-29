const chats = {
    english: {
        name: 'كورس الإنجليزي',
        messages: [
            { text: 'ما الحمع من الفيديوهات عمرها سنة مستر؟', sender: 'طالب', type: 'received', time: '3:20 ع' },
            { text: 'الفيديوهات لسه بالتمام ومع الوقت عمرها هيزيد', sender: 'مستر أحمد', type: 'received', time: '3:22 ع' },
            { text: 'من الأفضل التركيز على الرسائل العمدية', sender: 'مستر أحمد', type: 'received', time: '3:24 ع' },
            { text: 'بتوع الامتحانات الشهربة هي في المطالع اللي بتطلع في الرسالة', sender: 'مستر أحمد', type: 'received', time: '3:26 ع' },
            { text: '', sender: '', type: 'received', time: '' }, // فاصل
            { text: 'السلام عليكم شباب بكرا انشاء الله الامتحان للمستوى 2', sender: 'مستر أحمد', type: 'received', time: '6:00 ظ' },
            { text: 'الامتحان بيبدأ بالتمام من الساعة 3:30 ومدته ساعة ونص ببلاش', sender: 'مستر أحمد', type: 'received', time: '6:05 ظ' },
            { text: 'بعد ما تبرمو الامتحان هنبدأ الكورس مرات واحدة', sender: 'مستر أحمد', type: 'received', time: '6:10 ظ' },
            { text: 'الجلسة هالآا لازم تركزوا معايا بشدة', sender: 'مستر أحمد', type: 'received', time: '6:15 ظ' },
            { text: 'الكورس هالمرة من الساعة 4:30 لغاية الساعة 6', sender: 'مستر أحمد', type: 'received', time: '6:20 ظ' },
            { text: 'احنا هناخد بشويه لأن الامتحان بيبايع الوقت', sender: 'مستر أحمد', type: 'received', time: '6:25 ظ' },
        ]
    },
    cpp: {
        name: 'كورس C++',
        messages: [
            { text: 'الحل هالبرنامج للشرط هيا مصح مستر؟', sender: 'طالب', type: 'received', time: '2:15 ع' },
            { text: 'لا، البرنامج ليه مشكلة بسيطة في اللوجك القدري', sender: 'مستر خالد', type: 'received', time: '2:18 ع' },
            { text: 'المتغير بيبطبع قيمة شاذة بعوب', sender: 'طالب', type: 'received', time: '2:20 ع' },
            { text: 'باستعمل printf شال ديباج', sender: 'مستر خالد', type: 'received', time: '2:22 ع' },
            { text: '', sender: '', type: 'received', time: '' }, // فاصل
            { text: 'السلام عليكم يا لاطلاب باعاد اللي فيه امتحان للمستوى 2', sender: 'مستر خالد', type: 'received', time: '7:15 م' },
            { text: 'الامتحان بيبدأ مم الساعة 3:30 ببالضبط وهتمر ساعة ونص', sender: 'مستر خالد', type: 'received', time: '7:20 م' },
            { text: 'بعد الانتهاء من الامتحان هنبدأ الجلسة راحة', sender: 'مستر خالد', type: 'received', time: '7:25 م' },
            { text: 'الكورس هيبطلع من الساعة 6 وحد لغاية 8 بالبلاش', sender: 'مستر خالد', type: 'received', time: '7:30 م' },
            { text: 'هناخد تأخير شويه عشان الامتحان بيأخد وقت', sender: 'مستر خالد', type: 'received', time: '7:35 م' },
        ]
    }
};

function getAvatar(sender) {
    if (sender === 'أنت') {
        return 'أ';
    } else if (sender.includes('مستر أحمد')) {
        return '👨‍🏫';
    } else if (sender.includes('مستر خالد')) {
        return '👨‍🏫';
    } else {
        return sender.charAt(0).toUpperCase();
    }
}

let currentChat = 'english';

function loadChat(chatId) {
    currentChat = chatId;
    const chat = chats[chatId];
    document.querySelector('.chat-title').textContent = chat.name;
    const messagesDiv = document.getElementById('messages');
    messagesDiv.innerHTML = '';
    chat.messages.forEach(msg => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${msg.type}`;
        msgDiv.innerHTML = `
            <div class="message-bubble">
                <div class="msg-avatar">${getAvatar(msg.sender)}</div>
                <div class="msg-content">
                    <div>${msg.text}</div>
                    <div style="font-size: 12px; color: #666; margin-top: 5px;">${msg.sender} • ${msg.time}</div>
                </div>
            </div>
        `;
        messagesDiv.appendChild(msgDiv);
    });
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

document.querySelectorAll('.chat-item').forEach(item => {
    item.addEventListener('click', () => {
        document.querySelectorAll('.chat-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        loadChat(item.dataset.chat);
    });
});

document.getElementById('sendButton').addEventListener('click', () => {
    const input = document.getElementById('messageInput');
    const text = input.value.trim();
    if (text) {
        chats[currentChat].messages.push({ text, sender: 'أنت', type: 'sent' });
        loadChat(currentChat);
        input.value = '';
    }
});

document.getElementById('messageInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('sendButton').click();
    }
});

// Load initial chat
loadChat(currentChat);