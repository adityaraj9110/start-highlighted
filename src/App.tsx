import { useMemo, useState } from 'react';
import './App.css';

const STARS = 5;

function App() {
  const [lastHighLightIndex, setHighLightedIndex] = useState([]);
  const [ratingGiven, setRatingGiven] = useState<{
    ind: number;
    isRated: boolean;
  } | null>(null);

  const handleMOuseIn = (ind: number) => {
    const highLightedIndex = Array.from({ length: ind ? ind + 1 : 1 }).map(
      (_, ind) => ind
    );

    setHighLightedIndex(highLightedIndex);
  };
  const handleMouseOut = (ind: number) => {
    setHighLightedIndex((prev) => prev.filter((item) => item !== ind));
  };
  const isRatingGiven = useMemo(
    () => ratingGiven && ratingGiven?.isRated,
    [ratingGiven]
  );
  const handleClick = (ind: number) => {
    if (ind === 0 && isRatingGiven) {
      setRatingGiven({
        ind,
        isRated: false,
      });
      return;
    }
    setRatingGiven({
      ind,
      isRated: true,
    });
  };

  return (
    <div
      style={{
        display: 'flex',
        gap: '12px',
      }}
      onMouseLeave={() => setHighLightedIndex([])}
    >
      {Array.from({ length: STARS }).map((_, ind) => {
        return (
          <div
            key={ind}
            tabIndex={0}
            role="button"
            style={{
              width: '20px',
              height: '20px',
              border: '1px solid #ffffff1A',
              background:
                isRatingGiven && ind <= ratingGiven.ind
                  ? 'red'
                  : lastHighLightIndex.includes(ind)
                  ? 'red'
                  : undefined,
            }}
            onMouseEnter={() => handleMOuseIn(ind)}
            onMouseLeave={() => handleMouseOut(ind)}
            onClick={() => handleClick(ind)}
          />
        );
      })}
    </div>
  );
}

export default App;
