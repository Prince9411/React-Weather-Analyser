import {  useState } from "react";
import React from 'react'
import axios from "axios"
const Call = () => {
    const [city, setCity] = useState("")
    const [weather, setweather] = useState(null)
    const callHandler = async(e) => {
e.preventDefault()
try{
    const res= await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=c808a5f357130ec31e258038c283ee0f&units=metric`)
setweather(res.data)
}
catch(err)
{
    console.error(err);
}
    }
    
  return (
    <div className="text-xl font-bold bg-emerald-400 px-6 py-10 justify-center gap-3 rounded-lg">
      <input className="text-black font-bold mb-10 px-5 py-6 rounded-xl" onChange={(e) => {
        setCity(e.target.value)
      }}
      placeholder="Enter city name"
      value={city}
      ></input>
       { weather &&( 
        <div className="mt-4">
        <h1 >Weather:{weather.name}</h1>
         <h2>Humidity: {weather.main.humidity}</h2>
         <h2>Wind: {weather.wind.speed}</h2>
        </div>
         
       )}<br></br>
      <button className="bg-orange-500 rounded-md px-3 py-4" onClick={callHandler}>Search weather </button>
    </div>
  )
}

export default Call
