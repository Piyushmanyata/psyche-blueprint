import { Radar, Doughnut, Bar, Line, PolarArea } from 'react-chartjs-2';
import {
  Chart as ChartJS, RadialLinearScale, ArcElement, Tooltip, Legend,
  CategoryScale, LinearScale, BarElement, PointElement, LineElement, Filler,
} from 'chart.js';

ChartJS.register(
  RadialLinearScale, ArcElement, Tooltip, Legend,
  CategoryScale, LinearScale, BarElement, PointElement, LineElement, Filler
);

const baseFont = { family: "'Inter', sans-serif", size: 11, weight: 400 };
const gridColor = 'rgba(255,255,255,0.04)';
const tickColor = '#5a5968';
const tipCfg = { backgroundColor: '#161920', titleColor: '#e8e6f0', bodyColor: '#8b8a97', borderColor: 'rgba(168,133,255,0.2)', borderWidth: 1, padding: 12, cornerRadius: 10 };

export function IdentityRadar({ data, title }) {
  const cfg = {
    labels: data.map(d => d.trait),
    datasets: [{
      label: title,
      data: data.map(d => d.value),
      backgroundColor: 'rgba(168,133,255,0.12)',
      borderColor: '#a885ff',
      borderWidth: 2,
      pointBackgroundColor: '#a885ff',
      pointBorderColor: '#07080a',
      pointBorderWidth: 2,
      pointRadius: 4,
      pointHoverRadius: 6,
    }],
  };
  const opts = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: { legend: { display: false }, tooltip: { backgroundColor: '#161920', titleColor: '#e8e6f0', bodyColor: '#8b8a97', borderColor: 'rgba(168,133,255,0.2)', borderWidth: 1, padding: 12, cornerRadius: 10, titleFont: { ...baseFont, weight: 600 } } },
    scales: { r: { beginAtZero: true, max: 100, ticks: { display: false }, grid: { color: gridColor }, angleLines: { color: gridColor }, pointLabels: { color: tickColor, font: { ...baseFont, size: 10 } } } },
  };
  return <Radar data={cfg} options={opts} />;
}

export function DualRadar({ outer, inner }) {
  const cfg = {
    labels: outer.map(d => d.trait),
    datasets: [
      { label: 'Outer Persona', data: outer.map(d => d.value), backgroundColor: 'rgba(0,210,255,0.08)', borderColor: '#00d2ff', borderWidth: 2, pointBackgroundColor: '#00d2ff', pointRadius: 3 },
      { label: 'Inner Reality', data: inner.map(d => d.value), backgroundColor: 'rgba(255,107,157,0.08)', borderColor: '#ff6b9d', borderWidth: 2, pointBackgroundColor: '#ff6b9d', pointRadius: 3 },
    ],
  };
  const opts = {
    responsive: true, maintainAspectRatio: true,
    plugins: { legend: { position: 'bottom', labels: { color: tickColor, font: baseFont, padding: 20, usePointStyle: true, pointStyle: 'circle' } }, tooltip: { backgroundColor: '#161920', titleColor: '#e8e6f0', bodyColor: '#8b8a97', borderColor: 'rgba(168,133,255,0.2)', borderWidth: 1, padding: 12, cornerRadius: 10 } },
    scales: { r: { beginAtZero: true, max: 100, ticks: { display: false }, grid: { color: gridColor }, angleLines: { color: gridColor }, pointLabels: { color: tickColor, font: { ...baseFont, size: 10 } } } },
  };
  return <Radar data={cfg} options={opts} />;
}

export function CognitiveDoughnut({ data }) {
  const labels = Object.keys(data).map(k => k.replace(/([A-Z])/g, ' $1').trim());
  const values = Object.values(data);
  const colors = ['#a885ff','#6c5ce7','#ff6b9d','#ffd93d','#00d2ff','#0cebeb','#e17055','#fd79a8','#74b9ff'];
  const cfg = {
    labels,
    datasets: [{ data: values, backgroundColor: colors.slice(0, values.length).map(c => c + '33'), borderColor: colors.slice(0, values.length), borderWidth: 2, hoverBorderWidth: 3 }],
  };
  const opts = {
    responsive: true, maintainAspectRatio: true, cutout: '65%',
    plugins: { legend: { position: 'bottom', labels: { color: tickColor, font: { ...baseFont, size: 10 }, padding: 12, usePointStyle: true, pointStyle: 'circle' } }, tooltip: { backgroundColor: '#161920', titleColor: '#e8e6f0', bodyColor: '#8b8a97', borderColor: 'rgba(168,133,255,0.2)', borderWidth: 1, padding: 12, cornerRadius: 10 } },
  };
  return <Doughnut data={cfg} options={opts} />;
}

export function WealthLineChart({ data }) {
  const cfg = {
    labels: data.map(d => d.age),
    datasets: [
      { label: 'Wealth', data: data.map(d => d.wealth), borderColor: '#a885ff', backgroundColor: 'rgba(168,133,255,0.08)', fill: true, tension: 0.4, pointRadius: 4, pointBackgroundColor: '#a885ff', pointBorderColor: '#07080a', pointBorderWidth: 2 },
      { label: 'Stability', data: data.map(d => d.stability), borderColor: '#0cebeb', backgroundColor: 'rgba(12,235,235,0.05)', fill: true, tension: 0.4, pointRadius: 4, pointBackgroundColor: '#0cebeb', pointBorderColor: '#07080a', pointBorderWidth: 2 },
    ],
  };
  const opts = {
    responsive: true, maintainAspectRatio: true,
    plugins: { legend: { position: 'bottom', labels: { color: tickColor, font: baseFont, padding: 20, usePointStyle: true, pointStyle: 'circle' } }, tooltip: { backgroundColor: '#161920', titleColor: '#e8e6f0', bodyColor: '#8b8a97', borderColor: 'rgba(168,133,255,0.2)', borderWidth: 1, padding: 12, cornerRadius: 10, mode: 'index', intersect: false } },
    scales: { x: { grid: { color: gridColor }, ticks: { color: tickColor, font: baseFont } }, y: { beginAtZero: true, max: 100, grid: { color: gridColor }, ticks: { color: tickColor, font: baseFont } } },
  };
  return <Line data={cfg} options={opts} />;
}

export function VocationalBar({ data }) {
  const colors = ['#a885ff', '#ff6b9d', '#00d2ff', '#ffd93d'];
  const cfg = {
    labels: data.map(d => d.domain.split(' & ')[0]),
    datasets: [{ label: 'Aptitude Fit %', data: data.map(d => d.fit), backgroundColor: colors.map(c => c + '44'), borderColor: colors, borderWidth: 2, borderRadius: 8, barThickness: 40 }],
  };
  const opts = {
    responsive: true, maintainAspectRatio: true, indexAxis: 'y',
    plugins: { legend: { display: false }, tooltip: { backgroundColor: '#161920', titleColor: '#e8e6f0', bodyColor: '#8b8a97', borderColor: 'rgba(168,133,255,0.2)', borderWidth: 1, padding: 12, cornerRadius: 10 } },
    scales: { x: { beginAtZero: true, max: 100, grid: { color: gridColor }, ticks: { color: tickColor, font: baseFont } }, y: { grid: { display: false }, ticks: { color: '#8b8a97', font: { ...baseFont, size: 11 } } } },
  };
  return <Bar data={cfg} options={opts} />;
}

export function HealthPolar({ data }) {
  const labels = Object.keys(data).map(k => k.replace(/([A-Z])/g, ' $1').trim());
  const values = Object.values(data);
  const colors = ['#ff6b9d','#ffd93d','#e17055','#0cebeb','#a885ff','#6c5ce7','#00d2ff'];
  const cfg = {
    labels,
    datasets: [{ data: values, backgroundColor: colors.map(c => c + '33'), borderColor: colors, borderWidth: 2 }],
  };
  const opts = {
    responsive: true, maintainAspectRatio: true,
    plugins: { legend: { position: 'bottom', labels: { color: tickColor, font: { ...baseFont, size: 10 }, padding: 10, usePointStyle: true, pointStyle: 'circle' } }, tooltip: { backgroundColor: '#161920', titleColor: '#e8e6f0', bodyColor: '#8b8a97', borderColor: 'rgba(168,133,255,0.2)', borderWidth: 1, padding: 12, cornerRadius: 10 } },
    scales: { r: { beginAtZero: true, max: 100, ticks: { display: false }, grid: { color: gridColor } } },
  };
  return <PolarArea data={cfg} options={opts} />;
}

export function CrisisPolar({ data }) {
  const labels = Object.keys(data).map(k => k.replace(/([A-Z])/g, ' $1').trim());
  const values = Object.values(data);
  const colors = ['#ff6b9d','#a885ff','#ffd93d','#00d2ff','#e17055','#0cebeb','#6c5ce7','#fd79a8'];
  const cfg = {
    labels,
    datasets: [{ data: values, backgroundColor: colors.map(c => c + '33'), borderColor: colors, borderWidth: 2 }],
  };
  const opts = {
    responsive: true, maintainAspectRatio: true,
    plugins: { legend: { position: 'bottom', labels: { color: tickColor, font: { ...baseFont, size: 10 }, padding: 10, usePointStyle: true, pointStyle: 'circle' } }, tooltip: { backgroundColor: '#161920', titleColor: '#e8e6f0', bodyColor: '#8b8a97', borderColor: 'rgba(168,133,255,0.2)', borderWidth: 1, padding: 12, cornerRadius: 10 } },
    scales: { r: { beginAtZero: true, max: 100, ticks: { display: false }, grid: { color: gridColor } } },
  };
  return <PolarArea data={cfg} options={opts} />;
}

export function CommRadar({ data }) {
  const labels = Object.keys(data).map(k => k.replace(/([A-Z])/g, ' $1').trim());
  const values = Object.values(data);
  const cfg = {
    labels,
    datasets: [{ label: 'Communication', data: values, backgroundColor: 'rgba(255,107,157,0.1)', borderColor: '#ff6b9d', borderWidth: 2, pointBackgroundColor: '#ff6b9d', pointRadius: 4 }],
  };
  const opts = {
    responsive: true, maintainAspectRatio: true,
    plugins: { legend: { display: false }, tooltip: { backgroundColor: '#161920', titleColor: '#e8e6f0', bodyColor: '#8b8a97', borderColor: 'rgba(168,133,255,0.2)', borderWidth: 1, padding: 12, cornerRadius: 10 } },
    scales: { r: { beginAtZero: true, max: 100, ticks: { display: false }, grid: { color: gridColor }, angleLines: { color: gridColor }, pointLabels: { color: tickColor, font: { ...baseFont, size: 10 } } } },
  };
  return <Radar data={cfg} options={opts} />;
}

export function TimelineBar({ data }) {
  const cfg = {
    labels: data.map(d => d.phase),
    datasets: [
      { label: 'Intensity', data: data.map(d => d.intensity), backgroundColor: 'rgba(168,133,255,0.4)', borderColor: '#a885ff', borderWidth: 2, borderRadius: 6 },
      { label: 'Growth', data: data.map(d => d.growth), backgroundColor: 'rgba(12,235,235,0.4)', borderColor: '#0cebeb', borderWidth: 2, borderRadius: 6 },
      { label: 'Pain', data: data.map(d => d.pain), backgroundColor: 'rgba(255,107,157,0.4)', borderColor: '#ff6b9d', borderWidth: 2, borderRadius: 6 },
    ],
  };
  const opts = {
    responsive: true, maintainAspectRatio: true,
    plugins: { legend: { position: 'bottom', labels: { color: tickColor, font: baseFont, padding: 20, usePointStyle: true, pointStyle: 'circle' } }, tooltip: { backgroundColor: '#161920', titleColor: '#e8e6f0', bodyColor: '#8b8a97', borderColor: 'rgba(168,133,255,0.2)', borderWidth: 1, padding: 12, cornerRadius: 10 } },
    scales: { x: { grid: { display: false }, ticks: { color: tickColor, font: { ...baseFont, size: 9 }, maxRotation: 30 } }, y: { beginAtZero: true, max: 100, grid: { color: gridColor }, ticks: { color: tickColor, font: baseFont } } },
  };
  return <Bar data={cfg} options={opts} />;
}

export function SpectrumBar({ data }) {
  const cfg = {
    labels: data.map(d => d.dimension),
    datasets: [
      { label: 'Light Side', data: data.map(d => d.light), backgroundColor: 'rgba(168,133,255,0.5)', borderColor: '#a885ff', borderWidth: 2, borderRadius: 6 },
      { label: 'Shadow Side', data: data.map(d => d.shadow), backgroundColor: 'rgba(255,107,157,0.5)', borderColor: '#ff6b9d', borderWidth: 2, borderRadius: 6 },
    ],
  };
  const opts = {
    responsive: true, maintainAspectRatio: true, indexAxis: 'y',
    plugins: { legend: { position: 'bottom', labels: { color: tickColor, font: baseFont, padding: 20, usePointStyle: true, pointStyle: 'circle' } }, tooltip: tipCfg },
    scales: { x: { beginAtZero: true, max: 100, grid: { color: gridColor }, ticks: { color: tickColor, font: baseFont } }, y: { grid: { display: false }, ticks: { color: '#8b8a97', font: { ...baseFont, size: 11 } } } },
  };
  return <Bar data={cfg} options={opts} />;
}

export function EmotionalComparison({ data }) {
  const cfg = {
    labels: data.labels,
    datasets: [
      { label: 'This Individual', data: data.thisIndividual, backgroundColor: 'rgba(168,133,255,0.15)', borderColor: '#a885ff', borderWidth: 2, pointBackgroundColor: '#a885ff', pointRadius: 4 },
      { label: 'Average Person', data: data.averagePerson, backgroundColor: 'rgba(255,217,61,0.1)', borderColor: '#ffd93d', borderWidth: 2, pointBackgroundColor: '#ffd93d', pointRadius: 4, borderDash: [5,5] },
    ],
  };
  const opts = {
    responsive: true, maintainAspectRatio: true,
    plugins: { legend: { position: 'bottom', labels: { color: tickColor, font: baseFont, padding: 20, usePointStyle: true, pointStyle: 'circle' } }, tooltip: tipCfg },
    scales: { r: { beginAtZero: true, max: 100, ticks: { display: false }, grid: { color: gridColor }, angleLines: { color: gridColor }, pointLabels: { color: tickColor, font: { ...baseFont, size: 10 } } } },
  };
  return <Radar data={cfg} options={opts} />;
}

export function EnergyLine({ data }) {
  const cfg = {
    labels: data.labels,
    datasets: [
      { label: 'Mental', data: data.mental, borderColor: '#a885ff', backgroundColor: 'rgba(168,133,255,0.08)', fill: true, tension: 0.4, pointRadius: 3, pointBackgroundColor: '#a885ff' },
      { label: 'Physical', data: data.physical, borderColor: '#0cebeb', backgroundColor: 'rgba(12,235,235,0.05)', fill: true, tension: 0.4, pointRadius: 3, pointBackgroundColor: '#0cebeb' },
      { label: 'Emotional', data: data.emotional, borderColor: '#ff6b9d', backgroundColor: 'rgba(255,107,157,0.05)', fill: true, tension: 0.4, pointRadius: 3, pointBackgroundColor: '#ff6b9d' },
    ],
  };
  const opts = {
    responsive: true, maintainAspectRatio: true,
    plugins: { legend: { position: 'bottom', labels: { color: tickColor, font: baseFont, padding: 20, usePointStyle: true, pointStyle: 'circle' } }, tooltip: { ...tipCfg, mode: 'index', intersect: false } },
    scales: { x: { grid: { color: gridColor }, ticks: { color: tickColor, font: baseFont } }, y: { beginAtZero: true, max: 100, grid: { color: gridColor }, ticks: { color: tickColor, font: baseFont } } },
  };
  return <Line data={cfg} options={opts} />;
}

export function RelationshipRadar({ data, label, color }) {
  const labels = Object.keys(data);
  const values = Object.values(data);
  const cfg = {
    labels: labels.map(l => l.charAt(0).toUpperCase() + l.slice(1)),
    datasets: [{ label, data: values, backgroundColor: color + '15', borderColor: color, borderWidth: 2, pointBackgroundColor: color, pointRadius: 4 }],
  };
  const opts = {
    responsive: true, maintainAspectRatio: true,
    plugins: { legend: { display: false }, tooltip: tipCfg },
    scales: { r: { beginAtZero: true, max: 100, ticks: { display: false }, grid: { color: gridColor }, angleLines: { color: gridColor }, pointLabels: { color: tickColor, font: { ...baseFont, size: 10 } } } },
  };
  return <Radar data={cfg} options={opts} />;
}

export function RebirthLine({ data }) {
  const cfg = {
    labels: data.map(d => d.age),
    datasets: [{
      label: 'Severity', data: data.map(d => d.severity),
      borderColor: '#ff6b9d', backgroundColor: 'rgba(255,107,157,0.1)', fill: true,
      tension: 0.3, pointRadius: 6, pointBackgroundColor: data.map(d => d.severity > 80 ? '#ff4444' : d.severity > 60 ? '#ff6b9d' : '#a885ff'),
      pointBorderColor: '#07080a', pointBorderWidth: 2,
    }],
  };
  const opts = {
    responsive: true, maintainAspectRatio: true,
    plugins: { legend: { display: false }, tooltip: { ...tipCfg, callbacks: { label: ctx => `Severity: ${ctx.raw}%`, afterLabel: ctx => data[ctx.dataIndex]?.event || '' } } },
    scales: { x: { grid: { color: gridColor }, ticks: { color: tickColor, font: baseFont } }, y: { beginAtZero: true, max: 100, grid: { color: gridColor }, ticks: { color: tickColor, font: baseFont } } },
  };
  return <Line data={cfg} options={opts} />;
}

export function FearDesireBar({ fears, desires }) {
  const cfg = {
    labels: fears.map((f, i) => `${i + 1}`),
    datasets: [
      { label: 'Fears', data: fears.map(f => -f.intensity), backgroundColor: 'rgba(255,107,157,0.5)', borderColor: '#ff6b9d', borderWidth: 2, borderRadius: 6 },
      { label: 'Desires', data: desires.map(d => d.intensity), backgroundColor: 'rgba(168,133,255,0.5)', borderColor: '#a885ff', borderWidth: 2, borderRadius: 6 },
    ],
  };
  const opts = {
    responsive: true, maintainAspectRatio: true, indexAxis: 'y',
    plugins: { legend: { position: 'bottom', labels: { color: tickColor, font: baseFont, padding: 20, usePointStyle: true, pointStyle: 'circle' } }, tooltip: { ...tipCfg, callbacks: { label: ctx => `${ctx.dataset.label}: ${Math.abs(ctx.raw)}%` } } },
    scales: { x: { min: -100, max: 100, grid: { color: gridColor }, ticks: { color: tickColor, font: baseFont, callback: v => Math.abs(v) } }, y: { grid: { display: false }, ticks: { color: '#8b8a97', font: baseFont } } },
  };
  return <Bar data={cfg} options={opts} />;
}

export function StressGradientBar({ data }) {
  const cfg = {
    labels: data.map(d => d.stressLevel + '%'),
    datasets: [{ label: 'Stress Level', data: data.map(d => d.stressLevel), backgroundColor: data.map(d => d.color + '66'), borderColor: data.map(d => d.color), borderWidth: 2, borderRadius: 6, barThickness: 30 }],
  };
  const opts = {
    responsive: true, maintainAspectRatio: true,
    plugins: { legend: { display: false }, tooltip: { ...tipCfg, callbacks: { title: ctx => data[ctx[0].dataIndex]?.response, label: ctx => [`Mental: ${data[ctx.dataIndex]?.mentalState}`, `Physical: ${data[ctx.dataIndex]?.physicalState}`] } } },
    scales: { x: { grid: { display: false }, ticks: { color: tickColor, font: baseFont } }, y: { beginAtZero: true, max: 100, grid: { color: gridColor }, ticks: { color: tickColor, font: baseFont } } },
  };
  return <Bar data={cfg} options={opts} />;
}

export function AchievementLine({ data }) {
  const cfg = {
    labels: data.map(d => `Age ${d.age}`),
    datasets: [
      { label: 'Financial', data: data.map(d => d.financial), borderColor: '#b49aff', backgroundColor: 'rgba(180,154,255,0.06)', fill: true, tension: 0.4, pointRadius: 3 },
      { label: 'Wisdom', data: data.map(d => d.wisdom), borderColor: '#ffe066', backgroundColor: 'rgba(255,224,102,0.04)', fill: true, tension: 0.4, pointRadius: 3 },
      { label: 'Influence', data: data.map(d => d.influence), borderColor: '#00d4ff', backgroundColor: 'rgba(0,212,255,0.04)', fill: true, tension: 0.4, pointRadius: 3 },
      { label: 'Peace', data: data.map(d => d.peace), borderColor: '#10f0f0', backgroundColor: 'rgba(16,240,240,0.04)', fill: true, tension: 0.4, pointRadius: 3 },
    ],
  };
  const opts = {
    responsive: true, maintainAspectRatio: true,
    plugins: { legend: { position: 'bottom', labels: { color: tickColor, font: baseFont, padding: 20, usePointStyle: true, pointStyle: 'circle' } }, tooltip: { ...tipCfg, mode: 'index', intersect: false } },
    scales: { x: { grid: { color: gridColor }, ticks: { color: tickColor, font: baseFont } }, y: { beginAtZero: true, max: 100, grid: { color: gridColor }, ticks: { color: tickColor, font: baseFont } } },
  };
  return <Line data={cfg} options={opts} />;
}
