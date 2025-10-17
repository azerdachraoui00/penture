import { useEffect, useState } from 'react';
import axios from 'axios';
import { Button, Label, Modal, TextInput } from 'flowbite-react';
import toast from 'react-hot-toast';
import { useNavigate } from "react-router-dom";

const TableOne = () => {
    const navigate = useNavigate();
  const updatePeriodeByIdEtat = async (id:any) => {
    try {
      await axios
        .put("http://localhost:2000/adherent/update_etat/"+id)
        .then((response) => {
        });
        setTimeout(() => {
          toast.success(
            <b>
              Modifier Adherent  avec succès
            </b>
          );
        }, 10);
  
        // setTimeout(() => {
        //   window.location.reload();
        // }, 100);
    } catch (error) {
      console.log(error);
    }
  };
  const [coursInc, setcoursInc] = useState([]);

  const getAllTypesabInc = async () => {
      try {
        await axios.get("http://localhost:2000/adherent/inactif").then((response) => {
          setcoursInc(response?.data);
          console.log(response?.data)
        });
      } catch (error) {
        console.log(error);
      }
    };
      useEffect(() => {
        getAllTypesabInc() ; 
      },[]);      
const detail= (id:any) => {
    navigate(`/profile` ,  { state: { id }});
}
  return (
    <div>
    <div className="rounded-sm border border-stroke bg-white px-5 pt-6 pb-2.5 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-1">
      <h4 className="mb-6 text-xl font-semibold text-black dark:text-white">

        </h4>
      <div className="flex flex-col">
  <>
    {coursInc.map((item:any, index:any) => (
      <div key={index} className="grid grid-cols-3 border-b border-stroke dark:border-strokedark sm:grid-cols-5">
                <button onClick={() => detail(item?.adherant_id._id)}> 

        <div className="flex items-center gap-3 p-2.5 xl:p-5">

          <div className="flex-shrink-0">

            <img
              className="h-15 w-15 rounded-full object-cover object-center"
              src={`http://localhost:2000/images/Adherent/${item.adherant_id.img}`}
              alt={item.adherant_id.img}
              width={50}
              height={50}
            />
          </div>
        </div>
        </button> 
        <div className="flex items-center justify-center p-2.5 xl:p-5">
        <p className="text-black dark:text-white">{item.adherant_id.Fullname}</p>
      </div>
      <div className="flex items-center justify-center p-2.5 xl:p-5">
        <p className="text-black dark:text-white">{item.adherant_id.compte.email}</p>
      </div>
      <div className="flex items-center justify-center p-2.5 xl:p-5">
        <p className="text-black dark:text-white">{item.adherant_id.telephone}</p>
      </div>

      <div className="flex items-center justify-center p-2.5 xl:p-5">
        <p className="text-black dark:text-white">
          <div className="flex items-center space-x-3.5">
            <input
              className="mr-2 mt-[0.3rem] h-3.5 w-8 appearance-none rounded-[0.4375rem] bg-meta-6 before:pointer-events-none before:absolute before:h-3.5 before:w-3.5 before:rounded-full before:bg-transparent before:content-[''] after:absolute after:z-[2] after:-mt-[0.1875rem] after:h-5 after:w-5 after:rounded-full after:border-none after:bg-meta-6 after:shadow-[0_0px_3px_0_rgb(0_0_0_/_7%),_0_2px_2px_0_rgb(0_0_0_/_4%)] after:transition-[background-color_0.2s,transform_0.2s] after:content-[''] checked:bg-meta-6 checked:after:absolute checked:after:z-[2] checked:after:-mt-[3px] checked:after:ml-[1.0625rem] checked:after:h-5 checked:after:w-5 checked:after:rounded-full checked:after:border-none checked:after:bg-meta-6 checked:after:shadow-[0_3px_1px_-2px_rgba(0,0,0,0.2),_0_2px_2px_0_rgba(0,0,0,0.14),_0_1px_5px_0_rgba(0,0,0,0.12)] checked:after:transition-[background-color_0.2s,transform_0.2s] checked:after:content-[''] hover:cursor-pointer focus:outline-none focus:ring-0 focus:before:scale-100 focus:before:opacity-[0.12] focus:before:shadow-[3px_-1px_0px_13px_rgba(0,0,0,0.6)] focus:before:transition-[box-shadow_0.2s,transform_0.2s] focus:after:absolute focus:after:z-[1] focus:after:block focus:after:h-5 focus:after:w-5 focus:after:rounded-full focus:after:content-[''] checked:focus:border-meta-6 checked:focus:bg-meta-6 checked:focus:before:ml-[1.0625rem] checked:focus:before:scale-100 checked:focus:before:shadow-[3px_-1px_0px_13px_#3b71ca] checked:focus:before:transition-[box-shadow_0.2s,transform_0.2s] dark:bg-meta-6 dark:after:bg-meta-6 dark:checked:bg-meta-6 dark:checked:after:bg-meta-6 dark:focus:before:shadow-[3px_-1px_0px_13px_rgba(255,255,255,0.4)] dark:checked:focus:before:shadow-[3px_-1px_0px_13px_#3b71ca]"
              type="checkbox"
              role="switch"
              id={`flexSwitchCheckDefault_${index}`}
              checked={item.isBlocked}
              onChange={() => {
                updatePeriodeByIdEtat(item.adherant_id._id);
              }}
            />
            <label
              className="inline-block pl-[0.15rem] hover:cursor-pointer"
              htmlFor={`flexSwitchCheckDefault_${index}`}
            ></label>

          </div>
        </p>
      </div>
      </div>
    ))}
  </>
</div>
    </div>
    </div>

  );
};
export default TableOne;