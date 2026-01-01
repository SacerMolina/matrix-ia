let chatIdActual = localStorage.getItem('chatIdActual') || "chat_" + Date.now();

window.onload = () => { 
    actualizarListaHistorial(); 
    cargarChat(); 
};

async function cargarChat() {
    try {
        const res = await fetch(`/api/messages?chatId=${chatIdActual}`);
        const datos = await res.json();
        
        const welcome = document.getElementById('welcome-screen');
        const chatUI = document.getElementById('chat-container');
        const box = document.getElementById('chat-box');

        if (datos.length === 0) {
            welcome.style.display = 'flex';
            chatUI.style.display = 'none';
        } else {
            welcome.style.display = 'none';
            chatUI.style.display = 'flex';
            box.innerHTML = datos.map(m => `
                <div class="mensaje ${m.role}">
                    <span>${m.text}</span>
                    ${m.role === 'bot' ? `<button class="btn-speak" onclick="hablar('${m.text.replace(/'/g, "\\'")}')">🔊</button>` : ''}
                </div>
            `).join('');
            box.scrollTop = box.scrollHeight;
        }
    } catch (e) { console.error("Error cargando chat"); }
}

function hablar(texto) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(texto);
    utterance.lang = 'es-ES';
    window.speechSynthesis.speak(utterance);
}

async function enviarMensaje() {
    const input = document.getElementById('user-input');
    const texto = input.value.trim();
    if(!texto) return;

    input.disabled = true;
    try {
        await fetch('/api/messages', { 
            method: 'POST', 
            headers: {'Content-Type':'application/json'}, 
            body: JSON.stringify({ text: texto, chatId: chatIdActual }) 
        });
        input.value = '';
        await cargarChat();
        actualizarListaHistorial();
    } catch (e) { alert("Error de conexión"); }
    input.disabled = false;
    input.focus();
}

async function iniciarDesdeWelcome() {
    const text = document.getElementById('welcome-input').value;
    if(!text) return;
    document.getElementById('user-input').value = text;
    document.getElementById('welcome-input').value = '';
    await enviarMensaje();
}

async function actualizarListaHistorial() {
    const res = await fetch('/api/chats');
    const chats = await res.json();
    document.getElementById('history-list').innerHTML = chats.map(chat => `
        <div onclick="cambiarChat('${chat.id}')" style="padding:10px; cursor:pointer; color:${chat.id === chatIdActual ? '#00ff41' : '#8b949e'}; font-size:14px; border-bottom:1px solid #161b22;">
            💬 ${chat.titulo}
        </div>
    `).join('');
}

function cambiarChat(id) {
    chatIdActual = id;
    localStorage.setItem('chatIdActual', id);
    cargarChat();
    actualizarListaHistorial();
}

function nuevaConversacion() {
    chatIdActual = "chat_" + Date.now();
    localStorage.setItem('chatIdActual', chatIdActual);
    cargarChat();
    actualizarListaHistorial();
}