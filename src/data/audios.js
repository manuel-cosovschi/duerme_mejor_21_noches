import { Wind, Brain, CloudRain, Moon, Waves } from 'lucide-react';

export const audios = [
  {
    id: 1,
    title: 'Respiración 4-7-8',
    duration: '8 min',
    description: 'Técnica de respiración del Dr. Andrew Weil para activar el sistema nervioso parasimpático y reducir la ansiedad antes de dormir. Ideal para noches de mucha tensión.',
    category: 'Respiración',
    icon: 'Wind',
    fileName: 'respiracion-4-7-8',
    nights: [1, 6, 11, 15, 19],
  },
  {
    id: 2,
    title: 'Body Scan para Relajar el Cuerpo',
    duration: '15 min',
    description: 'Escaneo corporal guiado que recorre cada parte de tu cuerpo liberando tensión acumulada. Basado en la práctica MBSR de Jon Kabat-Zinn, adaptada para el sueño.',
    category: 'Meditación',
    icon: 'Brain',
    fileName: 'body-scan',
    nights: [3, 8, 13, 16, 20],
  },
  {
    id: 3,
    title: 'Sonidos de Lluvia para Dormir',
    duration: '45 min',
    description: 'Lluvia suave con truenos lejanos de fondo. Ruido rosado que enmascara sonidos ambientales y crea el ambiente perfecto para un sueño profundo y continuo.',
    category: 'Sonidos',
    icon: 'CloudRain',
    fileName: 'lluvia-dormir',
    nights: [4, 9, 12, 18],
  },
  {
    id: 4,
    title: 'Meditación Guiada para Soltar el Día',
    duration: '12 min',
    description: 'Visualización guiada que te ayuda a procesar y cerrar emocionalmente los eventos del día. Especialmente efectiva para personas que tienden a rumiar o revivir situaciones del trabajo.',
    category: 'Meditación',
    icon: 'Moon',
    fileName: 'soltar-el-dia',
    nights: [2, 7, 10, 14, 17, 21],
  },
  {
    id: 5,
    title: 'Relajación Muscular Progresiva',
    duration: '20 min',
    description: 'Técnica de Jacobson de tensión y relajación progresiva de grupos musculares. Reduce la tensión física acumulada durante el día y prepara el cuerpo para el sueño profundo.',
    category: 'Cuerpo',
    icon: 'Waves',
    fileName: 'relajacion-muscular',
    nights: [2, 5, 16],
  },
];

export const audioCategories = ['Todos', 'Respiración', 'Meditación', 'Sonidos', 'Cuerpo'];
