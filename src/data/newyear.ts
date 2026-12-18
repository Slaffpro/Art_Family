import set1 from '../assets/gift_set1.jpg';
import set1_1 from '../assets/gift_set1_1.jpg';
import set1_2 from '../assets/gift_set1_2.jpg';
import set1_3 from '../assets/gift_set1_3.jpg'; // ← было gift_set1_2.jpg (опечатка)
import set2 from '../assets/gift_set2.jpg';
import set3 from '../assets/gift_set3.jpg';
import set4 from '../assets/gift_set4.jpg';
import set4_1 from '../assets/gift_set4_1.jpg';
import set4_2 from '../assets/gift_set4_2.jpg';
import set4_3 from '../assets/gift_set4_3.jpg';
import set5 from '../assets/gift_set5.jpg';
import set5_1 from '../assets/gift_set5_1.jpg';
import set6 from '../assets/gift_set6.jpg';
import set7 from '../assets/gift_set7.jpg';
import set8 from '../assets/gift_set8.jpg';
import set9 from '../assets/gift_set9.jpg';
import set10 from '../assets/gift_set10.jpg';
import set11 from '../assets/gift_set11.jpg';
import set12 from '../assets/gift_set12.jpg';
import set13 from '../assets/gift_set13.jpg';
import set14 from '../assets/gift_set14.jpg';
import set15 from '../assets/gift_set15.jpg';
import set16 from '../assets/gift_set16.jpg';
import set16_1 from '../assets/gift_set16_1.jpg';
import set17 from '../assets/gift_set17.jpg';
import set17_1 from '../assets/gift_set17_1.jpg';
import set18 from '../assets/gift_set18.jpg';

export interface Gift {
  id: string;
  title: string;
  desc: string;
  src: string;
  gallery?: string[];
}

// Каждая позиция со своими фото.
// src = основное фото, gallery = дополнительные (если есть).
// Если gallery нет — в модалке стрелок не будет.
export const gifts: Gift[] = [
  {
    id: 'g1',
    title: 'Дед Мороз со Снегурочкой',
    desc: 'Классические Дед Мороз со Снегурочкой. Идеальный подарок, который запомнится.',
    src: set1,
    gallery: [set1, set1_1, set1_2, set1_3], // 4 фото
  },
  {
    id: 'g2',
    title: 'Подарочный бокс «Зимняя сказка»',
    desc: 'Кулон-оберег и подвески-перья в праздничной упаковке с открыткой ручной работы.',
    src: set2,
    // gallery нет — одно фото, стрелок не будет
  },
  {
    id: 'g3',
    title: 'Символ года',
    desc: 'Русская коза - символ 2027 года.',
    src: set3,
  },
  {
    id: 'g4',
    title: 'Серьги «Лунный камень»',
    desc: 'Лёгкие серьги из серебра с лунным камнем — нежное мерцание для зимнего вечера.',
    src: set4,
    gallery: [set4, set4_1, set4_2, set4_3], // 4 фото
  },
  {
    id: 'g5',
    title: 'Кольцо «Вечность»',
    desc: 'Классическое кольцо из белого золота с бриллиантовой крошкой. Символ бесконечной любви.',
    src: set5,
    gallery: [set5, set5_1], // 2 фото
  },
  {
    id: 'g6',
    title: 'Браслет «Ледяные узоры»',
    desc: 'Браслет из мельхиора с гравировкой морозных узоров. Каждый экземпляр уникален.',
    src: set6,
  },
  {
    id: 'g7',
    title: 'Кулон «Снежинка»',
    desc: 'Изящный кулон в форме снежинки из серебра 925 пробы. Идеален для новогоднего подарка.',
    src: set7,
  },
  {
    id: 'g8',
    title: 'Бокс «Рождественская ночь»',
    desc: 'Подарочный набор: кулон, серьги и открытка в бархатной коробочке. Всё для особенного вечера.',
    src: set8,
  },
  {
    id: 'g9',
    title: 'Кольцо «Змея»',
    desc: 'Кольцо в виде змеи из серебра с зелёным камнем. Символ мудрости и обновления.',
    src: set9,
  },
  {
    id: 'g10',
    title: 'Сувенир «Медведь»',
    desc: 'Фигурка медведя из мельхиора — символ силы и защиты. Отличный подарок для мужчины.',
    src: set10,
  },
  {
    id: 'g11',
    title: 'Набор «Весенний сад»',
    desc: 'Серьги-цветы и браслет из меди с патиной. Для тех, кто ждёт тепла и обновления.',
    src: set11,
  },
  {
    id: 'g12',
    title: 'Кулон «Оберег»',
    desc: 'Кулон с древним славянским символом из серебра. Защита и стиль в одном украшении.',
    src: set12,
  },
  {
    id: 'g13',
    title: 'Серьги «Капля росы»',
    desc: 'Минималистичные серьги из белого золота. Лёгкость и элегантность для любого повода.',
    src: set13,
  },
  {
    id: 'g14',
    title: 'Браслет «Кельтский узел»',
    desc: 'Браслет из бронзы с кельтским плетением. Символ бесконечности и связи поколений.',
    src: set14,
  },
  {
    id: 'g15',
    title: 'Подвеска «Звезда»',
    desc: 'Подвеска в форме звезды из серебра с фианитами. Сияй ярче всех в новогоднюю ночь.',
    src: set15,
  },
  {
    id: 'g16',
    title: 'Набор «Восточная сказка»',
    desc: 'Серьги и кулон из латуни с восточными мотивами. Для любителей экзотики и ярких образов.',
    src: set16,
    gallery: [set16, set16_1], // 2 фото
  },
  {
    id: 'g17',
    title: 'Бокс «Новогоднее чудо»',
    desc: 'Праздничный набор: кольцо, серьги и подвеска в подарочной упаковке. Всё для идеального подарка.',
    src: set17,
    gallery: [set17, set17_1], // 2 фото
  },
  {
    id: 'g18',
    title: 'Бокс «Новогоднее чудо»',
    desc: 'Праздничный набор: кольцо, серьги и подвеска в подарочной упаковке. Всё для идеального подарка.',
    src: set18,
  },
];