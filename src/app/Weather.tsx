'use client';

import Image from "next/image";
import { useEffect, useState } from "react";
import appid from '../appid.txt';
import cities from '../city.json';
import languages from '../language.json';
import './Weather.css';

type WeatherProps = {
  cityProps: string,
  languageProps: string,
  defaultInfoProps : {
    name: string
    wind: {
      speed: number
    }
    weather: Array<{
      icon: string
      main: string
      description: string
    }>
    main: {
      temp: number
      feels_like: number
      pressure: number
      humidity: number
      temp_min: number
      temp_max: number
    }
  }
};

type WeatherType = {
  name: string
  wind: {
    speed: number
  }
  weather: Array<{
    icon: string
    main: string
    description: string
  }>
  main: {
    temp: number
    feels_like: number
    pressure: number
    humidity: number
    temp_min: number
    temp_max: number
  }
}

export default function Weather({cityProps, languageProps, defaultInfoProps}: WeatherProps) {
  const [city, setCity] = useState<string>(cityProps);
  const [language, setLanguage] = useState<string>(languageProps);
  const [data, setData] = useState<WeatherType>(defaultInfoProps);

  const fetchWeather = async () => {
    const longitude = getCoordinate().lon;
    const latitude = getCoordinate().lat;
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&lang=${language}&units=metric&appid=${appid}`;
    const res = await fetch(url);
    if (res.ok){ return res.json(); }
    throw new Error(res.statusText);
  };

  const getCoordinate = () => {
    for (let i = 0; i < cities.length; i++) {
      if (cities[i].name === city) {
        return cities[i].coord;
      }
    }
    return cities[0].coord;
  };

  const cityChange = () => {
    const citySelect = document.getElementById('city_select') as HTMLSelectElement;
    setCity(citySelect.value);
  }

  const languageChange = () => {
    const langSelect = document.getElementById('lang_select') as HTMLSelectElement;
    setLanguage(langSelect.value);
  }

  useEffect(() => {
    fetchWeather()
      .then(result => setData(result))
      .catch(err => console.log(err))
  });

  return (
    <div className="weather">
      <div className="selects">
        <select id="city_select" onChange={cityChange} suppressHydrationWarning>
          {
            cities.map((city) => (
              <option value={city.name} key={city.name}>{city.name}</option>
            ))
          }
        </select>
        <select id="lang_select" onChange={languageChange} suppressHydrationWarning>
          {
            languages.map((language) => (
              <option value={language.abbr} key={language.abbr}>{language.lang}</option>
            ))
          }
        </select>
      </div>
      <h2>{data?.name}</h2>
      <figure>
        {
          data?.weather?.[0]?.icon &&
          <Image src={`https://openweathermap.org/img/wn/${data?.weather?.[0]?.icon}.png`} alt={data?.weather?.[0]?.main} width={75} height={75} />
        }
        <p className="weather_data">{data?.weather?.[0]?.description}</p>
        <p className="other_data"><span>Temperature:</span> {data?.main?.temp}°</p>
        <p className="other_data"><span>Feels like:</span> {data?.main?.feels_like}°</p>
        <p className="other_data"><span>Pressure:</span> {data?.main?.pressure} hPa</p>
        <p className="other_data"><span>Humidity:</span> {data?.main?.humidity} %</p>
        <p className="other_data"><span>Wind speed:</span> {data?.wind.speed} m/s</p>
        <p className="other_data"><span>Max:</span> {data?.main?.temp_max}°</p>
        <p className="other_data"><span>Min:</span> {data?.main?.temp_min}°</p>
      </figure>
    </div>
  );
}
