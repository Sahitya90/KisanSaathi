
import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import '../crop_recommendation/CropRecommendation.css';
import axios from 'axios';



function CropRecommendation (){

    const [nitrogen, setNitrogen] = useState("");
    const [phosphorus, setPhosphorus] = useState("");
    const [potassium, setPotassium] = useState("");
    const [temp, setTemperature] = useState("");
    const [humidity, setHumidity] = useState("");
    const [soilPh, setSoilPh] = useState("");
    const [cropData, setCropData] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [rainfall, setRainfall] = useState("");
    const navigate = useNavigate();

    const handlerecommendCrop = async (e) => {

        e.preventDefault();
        const inputData = {

            N : Number(nitrogen),
            P : Number(phosphorus),
            K : Number(potassium),
            temperature: Number(temp),
            humidity : Number(humidity),
            ph : Number(soilPh),
            rainfall : Number(rainfall),
        };
        try{
            setLoading(true);
            setError("");
            setCropData("");

            const response = await axios.post(
                "http://localhost:5000/api/crops/recommend", inputData
            )
            setCropData(response.data.recommended_crop);
        }catch(err){
            console.error(err);
        }finally{
            setLoading(false);
        }

    }

    return(
        <div className="main-container">
            <div className="heading">
                <h1>Crop Recommendation Dashboard</h1>
            </div>
            <div className="form">
                <form onSubmit={handlerecommendCrop}>

                <label className='title'> Nitrogen: </label>
                <input
                 type='number'
                 placeholder='Current Nitrogen content in the soil'
                 className='dataEntry'
                 step='0.01'
                 value={nitrogen}
                 onChange={(e)=> setNitrogen(e.target.value)}
                 />
                <label className='title'>Phosphorus: </label>
                <input
                 type='number'
                 placeholder='Current Phoshporus content in the soil'
                 className='dataEntry'
                 step='0.01'
                 value={phosphorus}
                 onChange={(e)=> setPhosphorus(e.target.value)}
                 />
                <label className='title'>Potassium: </label>
                <input
                 type='number'
                 placeholder='Current Potassium content in the soil'
                 className='dataEntry'
                 step='0.01'
                 value={potassium}
                 onChange={(e)=> setPotassium(e.target.value)}
                 />
                <label className='title'>Temeperature: </label>
                <input type="number"
                 placeholder='Temeperature right now'
                 className='dataEntry'
                 step='0.01'
                 value={temp}
                 onChange={(e)=> setTemperature(e.target.value)}
                  />
                <label className='title'>Humidity: </label>
                <input type="number"
                 placeholder='Humidity right now'
                 className='dataEntry'
                 step='0.01'
                 value={humidity}
                 onChange={(e)=> setHumidity(e.target.value)}
                 /> 
                <label className='title'>Soil pH: </label>
                <input type='number'
                 placeholder='Soil pH'
                 className='dataEntry'
                 step='0.01'
                 value={soilPh}
                 onChange={(e)=> setSoilPh(e.target.value)}
                 />
                 <label className='title'>Rainfall mm: </label>
                <input type='number'
                 placeholder='Enter the Rainfall(mm)'
                 className='dataEntry'
                 step='0.01'
                 value={rainfall}
                 onChange={(e)=> setRainfall(e.target.value)}
                 />

                <div className="button">
                <button>Recommend me the Crop</button>
                <button onClick={()=> navigate('/')}> Back to Dashboard </button>
                </div> 
                </form>

                {loading && <p>Analyzing soil conditions...</p>}
                {error && <p className='error'>{error}</p>}

                {cropData && (
                    <div className='result-box'>
                        <h2>Recommended Crop</h2>
                        <h1>{cropData.toUpperCase()}</h1>
                    </div>
                )}
            </div>
        </div>
    );
}

export default CropRecommendation;

