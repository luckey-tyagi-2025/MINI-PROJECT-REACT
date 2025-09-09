import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";
export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        
        city: "Meerut",
        feelsLike: 38.5,
        humidity: 72,
        temp: 31.5,
        tempMax: 31.5,
        tempMin: 31.5,
        weather: "haze"
    
    });

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    };
    return(
        <div style={{textAlign:"center"}}>
            <h1>Weather App by Delta</h1>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}