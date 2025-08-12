import React, { useEffect, useState } from 'react';
import './Weather.css';
import search_icon from '../assets/Search.png';
import clear_icon from '../assets/ClearSunny.png';
import cloud_icon from '../assets/Clouds.png';
import humidity_icon from '../assets/Humidity.png';
import rain_icon from '../assets/Rain.png';
import snow_icon from '../assets/Snow.png';
import sunny_icon from '../assets/Sunny.png';
import windy_icon from '../assets/Windy.png';

const Weather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [city, setCity] = useState('');

  const iconMap = {
    "Sunny": sunny_icon,
    "Clear": clear_icon,
    "Partly cloudy": cloud_icon,
    "Cloudy": cloud_icon,
    "Overcast": cloud_icon,
    "Mist": cloud_icon,
    "Patchy rain possible": rain_icon,
    "Rain": rain_icon,
    "Snow": snow_icon,
    "Blizzard": snow_icon,
    "Windy": windy_icon,
  };

  const search = async (cityName) => {
    try {
      const url = `https://api.weatherapi.com/v1/current.json?key=${import.meta.env.VITE_APP_ID}&q=${cityName}`;
      const response = await fetch(url);
      const data = await response.json();

      const conditionText = data.current.condition.text;
      const icon = iconMap[conditionText] || clear_icon;

      setWeatherData({
        humidity: data.current.humidity,
        windSpeed: data.current.wind_kph,
        temprature: Math.floor(data.current.temp_c),
        location: `${data.location.name}`,
        icon: icon,
      });
    } catch (error) {
      console.error("Error fetching weather:", error);
    }
  };

  useEffect(() => {
    search("Muzaffargarh");
  }, []);

  const handleSearch = () => {
    if (city.trim() !== '') {
      search(city);
    }
  };

  return (
    <div className='weather'>
      <div className='search-bar'>
        <input
          type="text"
          placeholder='Search City'
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <img src={search_icon} alt="Search" onClick={handleSearch} style={{ cursor: 'pointer' }} />
      </div>

      {weatherData && (
        <>
          <img src={weatherData.icon} alt="Weather Icon" className='weather-icon' />
          <p className='temp'>{weatherData.temprature}℃</p>
          <p className='location'>{weatherData.location}</p>
          <div className='weather-data'>
            <div className='col'>
              <img src={humidity_icon} alt="Humidity" className='weather-icon1' />
              <div>
                <p>{weatherData.humidity}%</p>
                <span>Humidity</span>
              </div>
            </div>
            <div className='col'>
              <img src={windy_icon} alt="Wind Speed" className='weather-icon1' />
              <div>
                <p>{weatherData.windSpeed} km/h</p>
                <span>Wind Speed</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Weather;
