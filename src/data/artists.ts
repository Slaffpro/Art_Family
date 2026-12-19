// ==================== Импорты картинок ====================
// Ювелир (Вячеслав)
import kolca from '../assets/kolca.png';
import monsters from '../assets/monsters.png';
import sergi1 from '../assets/sergi1.png';
import ringSnake from '../assets/ring_snake.png';
import braslet from '../assets/Braslet.png';
import podveska from '../assets/podveska.png';
import kulon from '../assets/kulon.png';
import sergi2 from '../assets/sergi2.png';
import sergi3 from '../assets/sergi3.png';
import sergiHrizantems from '../assets/sergi_hrizantems.png';
import nabor from '../assets/nabor.png';
import podveska2 from '../assets/podveska2.png';

// Художник (Татьяна)
import fox from '../assets/fox.png';
import flowers from '../assets/flowers.png';
import gora from '../assets/Gora.png';
import abstrakcia from '../assets/abstrakcia.png';
import moonhouse from '../assets/moonhouse.png';
import dug from '../assets/Dug.png';
import gori3 from '../assets/3gori.png';
import budda from '../assets/budda.png';
import girl from '../assets/Girl.jpg';
import foxSnow from '../assets/FoxSnow.png';
import vospominaniya from '../assets/vospominaniya.png';
import parus from '../assets/parus.png';

// ==================== Типы ====================
export type ArtistId = 'jeweler' | 'painter';

export interface Work {
  id: string;
  title: string;
  src: string;
}

export interface Artist {
  id: ArtistId;
  name: string;
  role: string;
  short: string;   // небольшое описание справа от фото
  about: string;   // подробный текст внизу
  theme: ArtistId;
  works: Work[];
}

// ==================== Данные ====================
export const artists: Record<ArtistId, Artist> = {
  jeweler: {
    id: 'jeweler',
    name: 'Вячеслав',
    role: 'Ювелир',
    short:
      'Меня зовут Вячеслав, я мастер-ремесленник, промышленный дизайнер и инженер. Много лет я руководил бюро промышленного дизайна — это был бесценный опыт, который научил меня видеть объект целиком: от первой идеи до готового изделия, от эскиза до серийного воплощения.',
    about:
      'За плечами — 18 лет в полиграфии и дизайне, два высших образования: инженер-электроник и инженер робототехнических систем, а ещё газоэлектросварка 4 разряда. Звучит как набор разных профессий, но на самом деле всё это — одна история: я люблю создавать вещи руками и головой. Я дважды становился Ремесленником года в Саратовской области. В моих руках металл оживает: титан, мельхиор, бронза, латунь, медь, серебро и золото. Я владею всеми техниками — от газовой и электрохимической пайки до гальваники, гравировки, литья металлов и их обработки.',
    theme: 'jeweler',
    works: [
      { id: 'j1',  title: 'Кольца «Северное сияние»', src: kolca },
      { id: 'j2',  title: 'Серьги «Листья лотоса»',   src: monsters },
      { id: 'j3',  title: 'Серьги «Астрал»',          src: sergi1 },
      { id: 'j4',  title: 'Кольцо «Змея»',            src: ringSnake },
      { id: 'p5',  title: 'Браслет «Звездный»',       src: braslet },
      { id: 'p6',  title: 'Серьги «Листья»',          src: podveska },
      { id: 'p7',  title: 'Кулон «Оберег»',           src: kulon },
      { id: 'p8',  title: 'Серьги «Конго»',           src: sergi2 },
      { id: 'p9',  title: 'Серьги «Гранат»',          src: sergi3 },
      { id: 'p10', title: 'Серьги «Хризантемы»',      src: sergiHrizantems },
      { id: 'p11', title: 'Набор «Фантазия»',         src: nabor },
      { id: 'p12', title: 'Подвески «Перья»',         src: podveska2 },
    ],
  },

  painter: {
    id: 'painter',
    name: 'Татьяна',
    role: 'Художник',
    short:
      'Меня зовут Татьяна, я профессиональный художник, дизайнер интерьера и преподаватель. Много лет работала в полиграфии, создавала современные интерьеры. Сейчас занимаюсь творчеством. Работаю со скульптурной пастой и акрилом: от тихих лирических пейзажей до смелых абстракций.',
    about:
      'За плечами — Саратовское художественное училище им. А.П. Боголюбова (Живопись) и Московский государственный университет печати имени Ивана Фёдорова (МГУП) (Графика). Работаю в разных техниках и стилях: масло, акварель, темпера. Последнее время увлеклась структурной пастой, в направлении Интерьерная-живопись. Но портреты и пейзажи с натуры не забыты. Пишу работы на заказ. Преподаю живопись и рисунок взрослым и детям. Провожу мастер-классы.',
    theme: 'painter',
    works: [
      { id: 'p1',  title: '«Лиса»',                  src: fox },
      { id: 'p2',  title: '«Одуванчики»',            src: flowers },
      { id: 'p3',  title: '«Горы»',                  src: gora },
      { id: 'p4',  title: '«Абстракция 1»',          src: abstrakcia },
      { id: 'p5',  title: '«Маяк»',                  src: moonhouse },
      { id: 'p6',  title: '«Волжский завтрак»',      src: dug },
      { id: 'p7',  title: '«Горы»',                  src: gori3 },
      { id: 'p8',  title: '«Будда»',                 src: budda },
      { id: 'p9',  title: '«Девочка в красном»',     src: girl },
      { id: 'p10', title: '«Лиса в снегу»',          src: foxSnow },
      { id: 'p11', title: '«Воспоминание»',          src: vospominaniya },
      { id: 'p12', title: '«Красный парус»',         src: parus },
    ],
  },
};