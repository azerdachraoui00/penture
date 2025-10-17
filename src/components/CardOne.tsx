import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import img from '../images/exercise.png'
const CardOne = () => {
  const navigate = useNavigate();
  const accessToken = localStorage.getItem('accessToken');
  const config = {
    headers: {
      'Authorization': accessToken,
    }
  };
  const [total , settotla ] = useState([])
  const getall = async () => {
    try {
      await axios.get(process.env.API_URL+"/adherent/contAdhActif",config)
        .then((response) => {
          settotla(response.data.activeAdherents)
        });
    } catch (error:any) {
      if (error.response.data.msg === "Invalid Authentication"){
        localStorage.removeItem('accessToken');
        navigate("/")

      }
      else
      {
        console.log(error)
      }
    }
  };
  
  const [statistique , setstatistique] = useState({
    adherentsThisMonth : ""
  })

  const getalla = async () => {
    try {
      await axios.get(process.env.API_URL+"/adherent/num")
        .then((response) => {
          console.log(response.data)
          setstatistique(response.data)
        });

    } catch (error:any) {
    
        console.log(error)
    }
  };
useEffect(()=>{
  getall()
  getalla()
}, [])


  return (

    <div className="rounded-sm border border-stroke bg-white py-6 px-7.5 shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="flex h-11.5 w-11.5 items-center justify-center rounded-full bg-meta-2 dark:bg-meta-4">
    <img src={img} alt="" />
      </div>

      <div className="mt-4 flex items-end justify-between">
        <div>
          <h4 className="text-title-md font-bold text-black dark:text-white">
           {statistique.adherentsThisMonth} 
          </h4>
          <span className="text-sm font-medium"> Adherents Actives</span>
        </div>        
      </div>
    </div>
  );
};

export default CardOne;
