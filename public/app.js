const form = document.getElementById('messageForm');
const messageContainer = document.getElementById('messages');

async function loadMessages() {
   const response = await fetch('/api/messages');
   const messages = await response.json();

   messageContainer.innerHTML = '';

   if (messages.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'empty';
      empty.textContent = 'No messages yet. Be the first to say hi!';
      messageContainer.appendChild(empty);
      return;
   }

   messages.forEach(message => {
      const div = document.createElement('div');
      div.className = 'message';

      const avatar = document.createElement('span');
      avatar.className = 'avatar';
      avatar.textContent = (message.name || '?').trim().charAt(0).toUpperCase();

      const body = document.createElement('div');
      body.className = 'message-body';

      const name = document.createElement('strong');
      name.textContent = message.name?.trim();

      const text = document.createElement('p');
      text.textContent = message.text?.trim();

      const time = document.createElement('small');
      time.textContent = new Date(message.timeStamp).toLocaleString();

      body.append(name, text, time);
      div.append(avatar, body);
      messageContainer.appendChild(div);
   });
   messageContainer.scrollTop = messageContainer.scrollHeight;
}

loadMessages();
setInterval(loadMessages, 3000);

form.addEventListener('submit', async (e) => {
   e.preventDefault();
   const name = document.getElementById('name').value;
   const text = document.getElementById('text').value;

   const response = await fetch('/api/messages', {
      method: 'POST',
      headers: {
         'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, text })
   });

   if (response.ok) {
      document.getElementById('text').value = '';
      document.getElementById('name').value = '';
      document.getElementById('text').focus();
      loadMessages();
   }
});
