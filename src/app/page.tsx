import React from 'react';
import Weather from './Weather';

const weatherProps = {
  cityProps: 'Tokyo',
  languageProps: 'en',
  defaultInfoProps : {
    name: '',
    wind: {
      speed: 0
    },
    weather: [{
      icon: '',
      main: '',
      description: ''
    }],
    main: {
      temp: 0,
      feels_like: 0,
      pressure: 0,
      humidity: 0,
      temp_min: 0,
      temp_max: 0
    }
  }
};

export const dynamic  = 'force-dynamic';
export default async function Home() {
  return (
    <React.StrictMode>
      <main>
        <div className="inner">
          <Weather {...weatherProps} />
        </div>
      </main>
    </React.StrictMode>
  );
}
