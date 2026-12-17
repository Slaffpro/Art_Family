import { useEffect, useState } from 'react';
import styles from './CountdownTimer.module.css';

const CountdownTimer = () => {
  const getTarget = () => {
    const now = new Date();
    const year = now.getMonth() === 11 && now.getDate() > 31 ? now.getFullYear() + 1 : now.getFullYear() + 1;
    return new Date(`January 1, ${year} 00:00:00`).getTime();
  };

  const [target] = useState(getTarget);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  const { days, hours, minutes, seconds } = timeLeft;

  return (
    <div className={styles.timer}>
      <span className={styles.label}>До Нового Года Осталось:</span>
      <span className={styles.value}>
        {days} {getDaysWord(days)} {hours} {getHoursWord(hours)} {minutes} {getMinutesWord(minutes)}
        {seconds > 0 && <> {seconds} {getSecondsWord(seconds)}</>}
      </span>
    </div>
  );
};

const getDaysWord = (n: number) => (n % 10 === 1 && n % 100 !== 11 ? 'день' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'дня' : 'дней');
const getHoursWord = (n: number) => (n % 10 === 1 && n % 100 !== 11 ? 'час' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'часа' : 'часов');
const getMinutesWord = (n: number) => (n % 10 === 1 && n % 100 !== 11 ? 'минута' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'минуты' : 'минут');
const getSecondsWord = (n: number) => (n % 10 === 1 && n % 100 !== 11 ? 'секунда' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'секунды' : 'секунд');

export default CountdownTimer;