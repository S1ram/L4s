// chat.js - handles chart and chat logic

// Chart.js code
const ctx = document.getElementById('myChart').getContext('2d');

// Initial chart data: count of chat messages
const chartData = {
  labels: ['Messages'],
  datasets: [{
    label: 'Total Chat Messages',
    data: [0],
    backgroundColor: ['#36a2eb']
  }]
};
const chart = new Chart(ctx, {
  type: 'bar',
  data: chartData,
  options: {
    scales: {
      y: { beginAtZero: true }
    }
  }
});

// Socket.io chat code
const socket = io();
const form = document.getElementById('chat-form');
const input = document.getElementById('m');
const messages = document.getElementById('messages');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  if (input.value) {
    socket.emit('chat message', input.value);
    input.value = '';
  }
});

// Track total messages
let messageCount = 0;
socket.on('chat message', function(msg) {
  const item = document.createElement('li');
  item.textContent = msg;
  messages.appendChild(item);
  messages.scrollTop = messages.scrollHeight;
  // Update chart
  messageCount++;
  chart.data.datasets[0].data[0] = messageCount;
  chart.update();
});
