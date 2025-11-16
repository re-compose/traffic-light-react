import { useEffect, useState } from 'react';

interface LightConfig {
  backgroundColor: string;
  duration: number;
  next: string;
}

interface TrafficLightConfig {
  [key: string]: LightConfig;
}

interface LightProps {
  backgroundColor?: string;
}

function Light({ backgroundColor }: LightProps) {
  return (
    <div
      aria-hidden={true}
      className="traffic-light"
      style={{ backgroundColor }}
    />
  );
}

interface TrafficLightProps {
  initialColor?: string;
  config: TrafficLightConfig;
  layout?: 'vertical' | 'horizontal';
}

export default function TrafficLight({
  initialColor = 'green',
  config,
  layout = 'vertical',
}: TrafficLightProps) {
  const [currentColor, setCurrentColor] = useState(initialColor);

  useEffect(() => {
    const { duration, next } = config[currentColor];

    const timerId = setTimeout(() => {
      setCurrentColor(next);
    }, duration);

    return () => {
      clearTimeout(timerId);
    };
  }, [currentColor, config]);

  return (
    <div
      aria-live="polite"
      aria-label={`Current light: ${currentColor}`}
      className={[
        'traffic-light-container',
        layout === 'vertical' && 'traffic-light-container--vertical',
      ]
        .filter((cls) => !!cls)
        .join(' ')}
    >
      {Object.keys(config).map((color) => (
        <Light
          key={color}
          backgroundColor={
            color === currentColor ? config[color].backgroundColor : undefined
          }
        />
      ))}
    </div>
  );
}

