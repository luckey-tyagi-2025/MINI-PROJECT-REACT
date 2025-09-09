import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';

export default function InfoBox({info}) {
    const INIT_URL = "https://images.unsplash.com/photo-1676837018587-882e8038257a?w=1600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHVzdGklMjB3ZWF0aGVyfGVufDB8fDB8fHww"
    
    let HOT_URL = "https://images.unsplash.com/photo-1524594081293-190a2fe0baae?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D"
    let COLD_URL = "https://images.unsplash.com/photo-1739536034653-34c6f8176b60?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTc4fHxjb2xkJTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D"
    let RAIN_URL = "https://plus.unsplash.com/premium_photo-1670002344425-f274ee445f76?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzN8fHJhaW4lMjB3ZWF0aGVyfGVufDB8fDB8fHww"


    return(

        <div className="InfoBox">
        <div className='cardContainer'>
         <Card sx={{ maxWidth: 345 }}>
         <CardMedia
        sx={{ height: 140 }}
        image={info.humidity > 80
            ? RAIN_URL : info.temp >15
            ? HOT_URL : COLD_URL
        }
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}{
            info.humidity > 80
            ? <ThunderstormIcon /> 
            : info.temp >15
            ? <AcUnitIcon />
            : <SunnyIcon />
        }
        </Typography>
        <Typography variant="body2" color="text.secondary" component="div">
        <div>Tempreature = {info.temp}&deg;C</div>
        <p>Humidity = {info.humidity}</p>
        <p>Min Temp = {info.tempMin}&deg;C</p>
        <p>Max Temp = {info.tempMax}&deg;C</p>
        <p>The Weather can be described as<i>{info.weather}</i> feels like {info.feelsLike}&deg;C</p>

        </Typography>
      </CardContent>
     
    </Card>
        </div>
        </div>
    );
}