const API_KEY='a242b8e75203376b05f62562a077627a'

export const getCurrentWeather=async(city)=>{
  const response=await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`
  );
  return response.json()
};

export const getHistoricWeather=async(lat,lon,timestamp)=>{
    const response=await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}`
    );
    return response.json()
};