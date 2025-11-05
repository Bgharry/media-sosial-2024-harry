// 1️⃣ Line Chart: Tren Global Pengguna Media Sosial
const ctx1 = document.getElementById('lineChart').getContext('2d');
new Chart(ctx1, {
  type: 'line',
  data: {
    labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'],
    datasets: [{
      label: 'Total Pengguna (miliar)',
      data: [2.1, 2.3, 2.6, 2.9, 3.2, 3.6, 4.0, 4.3, 4.7, 5.0],
      borderColor: '#1a73e8',
      backgroundColor: 'rgba(26,115,232,0.2)',
      fill: true,
      tension: 0.3
    }]
  },
  options: {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'Pertumbuhan Pengguna Media Sosial Dunia'
      },
      tooltip: { enabled: true },
      legend: { position: 'top' }
    },
    scales: {
      y: { beginAtZero: true, title: { display: true, text: 'Miliar Pengguna' } }
    }
  }
});

// 2️⃣ Bar Chart: Pengguna Media Sosial di Indonesia (2024)
const ctx2 = document.getElementById('barChart').getContext('2d');
new Chart(ctx2, {
  type: 'bar',
  data: {
    labels: ['Instagram', 'TikTok', 'Facebook', 'Twitter (X)', 'LinkedIn'],
    datasets: [{
      label: 'Juta Pengguna',
      data: [89, 65, 92, 30, 25],
      backgroundColor: ['#E1306C', '#69C9D0', '#1877F2', '#1DA1F2', '#0A66C2']
    }]
  },
  options: {
    responsive: true,
    plugins: {
      title: { display: true, text: 'Jumlah Pengguna Media Sosial di Indonesia (2024)' },
      tooltip: { enabled: true },
      legend: { display: false }
    },
    scales: {
      y: { beginAtZero: true, title: { display: true, text: 'Juta Pengguna' } }
    }
  }
});

// 3️⃣ Pie Chart: Proporsi Global Pengguna Media Sosial (2024)
const ctx3 = document.getElementById('pieChart').getContext('2d');
new Chart(ctx3, {
  type: 'pie',
  data: {
    labels: ['Instagram', 'TikTok', 'Facebook', 'Twitter (X)', 'LinkedIn'],
    datasets: [{
      data: [30, 25, 20, 15, 10],
      backgroundColor: ['#E1306C', '#69C9D0', '#1877F2', '#1DA1F2', '#0A66C2']
    }]
  },
  options: {
    responsive: true,
    plugins: {
      title: { display: true, text: 'Proporsi Pengguna Media Sosial Global (2024)' },
      legend: { position: 'right' },
      tooltip: { enabled: true }
    }
  }
});
