import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import img from "../images/courses.png"

const CardTwo = () => {
  const navigate = useNavigate();
  const accessToken = localStorage.getItem('accessToken');
  const config = {
    headers: {
      'Authorization': accessToken,
    }
  };
  const getall = async () => {
    try {
      await axios.get("http://localhost:2000/adherent/contAdhActif",config)
        .then(() => {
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
  
  const [statistique , setstatistique] = useState([])

  const getalla = async () => {
    try {
      await axios.get("http://localhost:2000/cours/getall")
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
            {statistique.length}
          </h4>
          <span className="text-sm font-medium">Cours Actives</span>
        </div>

      </div>
    </div>
  );
};

export default CardTwo;
