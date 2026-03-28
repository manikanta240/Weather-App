import React, { useState } from 'react'
import './index.css'

const App = () => {
  const [city, setCity] = useState('')

  const API_URL = 'https://api.openweathermap.org/data/2.5/weather'
  const API_KEY = '59531bafbc8fa771d7764d1946caefe5'
  const weatherinfo = async () => {
    let response = await fetch(
      `${API_URL}?q=${city}&units=metric&appid=${API_KEY}`
    )
    let data = await response.json()
    if (data.cod !== 200) {
      alert('City not found')
      return
    }
    let result = {
      city: data.name,
      temperature: data.main.temp,
      feels_like: data.main.feels_like,
      temp_max: data.main.temp_max,
      temp_min: data.main.temp_min,
      description: data.weather[0].description,
      pressure: data.main.pressure,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed
    }
    console.log(result)
    return result
  }
  const handleChange = e => {
    setCity(e.target.value)
  }

  const handleSearch = async e => {
    e.preventDefault()

    if (!city.trim()) {
      alert('Enter city')
      return
    }

    let result = await weatherinfo()

    if (result) {
      setWeather(result)
    }

    setCity('')
  }
  let weatherData = {
    city: 'sydney',
    description: 'overcast clouds',
    feels_like: 33.22,
    humidity: 32,
    pressure: 1006,
    temp_max: 33.69,
    temp_min: 33.69,
    temperature: 33.69,
    windSpeed: 7.38
  }
  const [weather, setWeather] = useState(weatherData)
  let updateWeather = data => {
    setWeather(data)
  }
  return (
    <div className='flex w-screen h-screen items-center justify-center'>
      <div className='h-8/12 w-110 items-center justify-center border-2 border-gray-400 rounded-lg bg-white'>
        <div className='mt-10 flex items-center justify-center'>
          <form
            onSubmit={handleSearch}
            className='flex items-center justify-center gap-0.5 inline-block flex-col'
          >
            <h1 className='text-3xl font-bold mb-4 flex items-center justify-center'>
              Weather App
            </h1>

            <div className='relative w-100'>
              <input
                type='text'
                value={city}
                onChange={handleChange}
                className='peer w-full border-2 border-gray-400 rounded px-3 pt-6 pb-2 focus:outline-none focus:border-blue-500'
                placeholder=' '
              />

              <label
                className='absolute left-3 bg-white px-1 text-gray-500 text-sm transition-all
            peer-placeholder-shown:top-4 
            peer-placeholder-shown:text-base 
            peer-focus:-top-2 
            peer-focus:text-sm 
            peer-focus:text-blue-500'
              >
                Enter City
              </label>
            </div>
            <br />
            <button
              className='ml-35 flex justify-center h-12 w-30 items-center bg-blue-500 text-white rounded-lg hover:bg-black'
              type='submit'
            >
              Search
            </button>
          </form>
        </div>
        <div className='flex items-center justify-center  gap-2 mt-5 flex-col'>
          <h3 className='font-extrabold gap-2 flex justify-center items-center'>
            {weather.city}
          </h3>
          <p className='gap-2 flex justify-center items-center'>
            temperature: {weather.temperature}&deg;C
          </p>
          <p className='gap-2 flex justify-center items-center'>
            feels_like: {weather.feels_like}
          </p>
          <p className='gap-2 flex justify-center items-center'>
            temp_max: {weather.temp_max}
          </p>
          <p className='gap-2 flex justify-center items-center'>
            description: {weather.description}
          </p>
          <p className='gap-2 flex justify-center items-center'>
            pressure: {weather.pressure}
          </p>
          <p className='gap-2 flex justify-center items-center'>
            humidity: {weather.humidity}
          </p>
          <p className='gap-2 flex justify-center items-center'>
            temp_min: {weather.temp_min}
          </p>
          <p className='gap-2 flex justify-center items-center'>
            windSpeed: {weather.windSpeed}{' '}
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
