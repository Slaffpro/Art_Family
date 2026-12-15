import garlandImg from '../../assets/christmas-corner.png';
import './ChristmasGarland.css';

export default function ChristmasGarland() {
  return (
    <div className="garland" aria-hidden="true">
      {/* Левый уголок — как есть */}
      <img
        className="garland__img garland__img--left"
        src={garlandImg}
        alt=""
      />
      {/* Правый уголок — отзеркаленный */}
      <img
        className="garland__img garland__img--right"
        src={garlandImg}
        alt=""
      />
    </div>
  );
}