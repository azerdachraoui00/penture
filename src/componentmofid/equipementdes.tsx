import axios from 'axios';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const ProjectCard = () => {
  const navigate = useNavigate();
  const accessToken = localStorage.getItem('accessToken');
  const config = {
    headers: {
      'Authorization': accessToken,
    }
  }


  const upadteEtat = async (id:any) => {
    try {
       
  
      await axios
        .put("http://localhost:2000/equipement/updateEtat/"+id,config)
        .then((response) => {
     { 
     toast.success(
        <b>
          Update Valide
        </b>)
        }
        });
    } catch (error:any) {
      if (error.response.data.msg === "Invalid Authentication"){
        localStorage.removeItem('accessToken');
        navigate("/")
      }
      else
      {
        console.log(error)
      }        }
  };
  const [equipement, setequipement] = useState([
    {
        img : "" , 
        nom : "" , 
        prix : "" , 
        _id : "" , 
        isBlocked : true
    }
  ]);
  const gethistorique = async () => {
    try {
      await axios
        .get("http://localhost:2000/equipement/getallIn"  ,  config)
        .then((response) => {
          console.log(response.data)
          setequipement(response?.data);
        });
    } catch (error:any) {
      if (error.response.data.msg === "Invalid Authentication"){
        localStorage.removeItem('accessToken');
        navigate("/")
      }
      else
      {
        console.log(error)
      }        }
  };
  useEffect(() => {
    gethistorique();
  },[]);
  const updatebyidById = async (id: any) => {
    try {
      const data = {
      }
      console.log(data)
      const response = await axios.post(`http://localhost:2000/paiement/reste/${id}`, data , config );
      console.log("data insert " + response);
    } catch (error:any) {
      if (error.response.data.msg === "Invalid Authentication"){
        localStorage.removeItem('accessToken');
        navigate("/")
      }
      else
      {
        toast.error("Une erreur s'est produite lors du traitement de la demande.");
        console.log(error)
      }          
    }
  };
  return (
    <div className="flex flex-wrap -mx-3 mb-5">
      <div className="w-full max-w-full px-3 mb-6 mx-auto">
        <div className="relative flex-[1_auto] flex flex-col break-words min-w-0 bg-clip-border rounded-[.95rem] bg-white m-5">
          <div className="relative flex flex-col min-w-0 break-words border border-dashed bg-clip-border rounded-2xl border-stone-200 bg-light/30">
            <div className="px-9 pt-5 flex justify-between items-stretch flex-wrap min-h-[70px] pb-0 bg-transparent">
              <h3 className="flex flex-col items-start justify-center m-2 ml-0 font-medium text-xl/tight text-dark">
                <span className="mr-3 font-semibold text-dark">Projects Deliveries</span>
                <span className="mt-1 font-medium text-secondary-dark text-lg/normal">All projects from the Loopple team</span>
              </h3>
            </div>
            <div className="flex-auto block py-8 pt-6 px-9">
              <div className="overflow-x-auto">
              <table className="w-full my-0 align-middle text-dark border-neutral-200">
                  <thead className="align-bottom">
                    <tr className="font-semibold text-[0.95rem] text-secondary-dark">
                    <th className="pb-3 text-start min-w-[175px]">Index </th>

                      <th className="pb-3 text-start min-w-[175px]">Nom</th>
                      <th className="pb-3 text-start min-w-[100px]">Prix</th>
                      <th className="pb-3 pr-12 text-start min-w-[175px]">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    
                    {equipement.map((item, index) => (

                      <tr key={index} className="border-b border-dashed last:border-b-0" >
                
                                <td className="p-3 pr-0">
                          <span className="font-semibold text-light-inverse text-md/normal">{index}</span>
                        </td>
                        <td className="p-3 pl-0">
                          <div className="flex items-center">
                            <div className="relative inline-block shrink-0 rounded-2xl me-3">
                               <img src={`http://localhost:2000/images/equipement/${item?.img}`} className="w-[50px] h-[50px] inline-block shrink-0 rounded-2xl" alt="" />
                            </div>
                            <div className="flex flex-col justify-start">
                              <a href="javascript:void(0)" className="mb-1 font-semibold transition-colors duration-200 ease-in-out text-lg/normal text-secondary-inverse hover:text-primary">{item?.nom}</a>
                            </div>
                          </div>
                        </td>

                        <td className="p-3 pr-0">
                          <span className="font-semibold text-light-inverse text-md/normal">{item.prix}</span>
                        </td>
                        <td className="p-3 pr-0">
                              <div className="flex items-center">
                              <input
  className="mr-2 mt-[0.3rem] h-3.5 w-8 appearance-none rounded-[0.4375rem] bg-meta-6 before:pointer-events-none before:absolute before:h-3.5 before:w-3.5 before:rounded-full before:bg-transparent before:content-[''] after:absolute after:z-[2] after:-mt-[0.1875rem] after:h-5 after:w-5 after:rounded-full after:border-none after:bg-meta-6 after:shadow-[0_0px_3px_0_rgb(0_0_0_/_7%),_0_2px_2px_0_rgb(0_0_0_/_4%)] after:transition-[background-color_0.2s,transform_0.2s] after:content-[''] checked:bg-meta-6 checked:after:absolute checked:after:z-[2] checked:after:-mt-[3px] checked:after:ml-[1.0625rem] checked:after:h-5 checked:after:w-5 checked:after:rounded-full checked:after:border-none checked:after:bg-meta-6 checked:after:shadow-[0_3px_1px_-2px_rgba(0,0,0,0.2),_0_2px_2px_0_rgba(0,0,0,0.14),_0_1px_5px_0_rgba(0,0,0,0.12)] checked:after:transition-[background-color_0.2s,transform_0.2s] checked:after:content-[''] hover:cursor-pointer focus:outline-none focus:ring-0 focus:before:scale-100 focus:before:opacity-[0.12] focus:before:shadow-[3px_-1px_0px_13px_rgba(0,0,0,0.6)] focus:before:transition-[box-shadow_0.2s,transform_0.2s] focus:after:absolute focus:after:z-[1] focus:after:block focus:after:h-5 focus:after:w-5 focus:after:rounded-full focus:after:content-[''] checked:focus:border-meta-6 checked:focus:bg-meta-6 checked:focus:before:ml-[1.0625rem] checked:focus:before:scale-100 checked:focus:before:shadow-[3px_-1px_0px_13px_#3b71ca] checked:focus:before:transition-[box-shadow_0.2s,transform_0.2s] dark:bg-meta-6 dark:after:bg-meta-6 dark:checked:bg-meta-6 dark:checked:after:bg-meta-6 dark:focus:before:shadow-[3px_-1px_0px_13px_rgba(255,255,255,0.4)] dark:checked:focus:before:shadow-[3px_-1px_0px_13px_#3b71ca]"
  type="checkbox"
  role="switch"
  id="flexSwitchCheckDefault"
  checked={item?.isBlocked}
  onClick={() => {
    upadteEtat(item?._id)
  }}
/>
<label
  className="inline-block pl-[0.15rem] hover:cursor-pointer"
  htmlFor="flexSwitchCheckDefault"
/>
  </div>
</td>

                      </tr>

                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
