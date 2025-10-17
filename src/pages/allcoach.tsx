import { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from "react-router-dom";

const TableOne = () => {
    const navigate = useNavigate();
    const accessToken = localStorage.getItem('accessToken');
    const config = {
      headers: {
        'Authorization': accessToken,
      }
    };
  const updatePeriodeByIdEtat = async (id:any) => {
    try {
      await axios
        .put("http://localhost:2000/coach/updateEtatcoach/"+id ,  {
          isBlocked : true
        } , config)
        .then((response) => {

        });
        setTimeout(() => {
          toast.success(
            <b>
              Modifier Coach  avec succès
            </b>
          );
        }, 10);
  
        // setTimeout(() => {
        //   window.location.reload();
        // }, 100);
    } catch (error:any) {
      if (error.response.data.msg === "Invalid Authentication"){
        localStorage.removeItem('accessToken');
        navigate("/")

      }
      else
      {
        console.log(error)
      }       }
  };
  const [coursInc, setcoursInc] = useState([]);

  const getAllTypesabInc = async () => {
      try {
        await axios.get("http://localhost:2000/coach/getallIn" , config).then((response) => {
          console.log(response.data)

          setcoursInc(response?.data);
          console.log()
        });
      } catch (error:any) {
        if (error.response.data.msg === "Invalid Authentication"){
          localStorage.removeItem('accessToken');
          navigate("/")
  
        }
        else
        {
          console.log(error)
        }         }
    };

const [type_abonnement, setType_abonnement] = useState([]);

const getAllTypesab = async () => {
  if (!accessToken) {
    console.log("Access token is missing.");
    return;
  }

  try {
    const response = await axios.get("http://localhost:2000/coach/getall", config);
    console.log(response.data)
    setType_abonnement(response?.data);
  } catch (error:any) {
    if (error.response.data.msg === "Invalid Authentication"){
      localStorage.removeItem('accessToken');
      navigate("/")

    }
    else
    {
      console.log(error)
    }     }
};

useEffect(() => {
  getAllTypesab();
  getAllTypesabInc();
}, []);
      const [verif, setverif ] = useState(true)
const detail= (id:any) => {
    navigate(`/profile` ,  { state: { id }});
}
  return (
    <div>
    <div className="bg-black flex justify-start space-x-4 mb-5 p-5">
  <button  onClick={
    () =>  setverif(true)}  className="relative inline-flex items-center justify-center p-4 px-6 py-3 overflow-hidden font-medium text-white transition duration-300 ease-out border-2 border-purple-500 rounded-full shadow-md group hover:bg-meta-6">
  <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-purple-500 group-hover:translate-x-0 ease">
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
    </svg>
  </span>
  <span className="absolute flex items-center justify-center w-full h-full text-white transition-all duration-300 transform group-hover:translate-x-full ease">   Coach Activer  </span>
  <span className="relative invisible">     Coach Activer 
  </span>
</button>
  <button  onClick={
    () =>  setverif(false)}  className="relative inline-flex items-center justify-center p-4 px-6 py-3 overflow-hidden font-medium text-white transition duration-300 ease-out border-2 border-purple-500 rounded-full shadow-md group hover:bg-meta-6">
  <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-purple-500 group-hover:translate-x-0 ease">
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
    </svg>
  </span>
  <span className="absolute flex items-center justify-center w-full h-full text-white transition-all duration-300 transform group-hover:translate-x-full ease">   Coach Desactiver  </span>
  <span className="relative invisible">   Coach Desactiver  </span>
</button>
</div>
    <div className="rounded-sm border border-stroke bg-white px-5 pt-6 pb-2.5 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-1">
      <h4 className="mb-6 text-xl font-semibold text-black dark:text-white">
              
        </h4>
      <div className="flex flex-col">
        <div className="grid grid-cols-3 rounded-sm bg-gray-2 dark:bg-meta-4 sm:grid-cols-5">
          <div className="p-2.5 xl:p-5">
            <h5 className="text-sm font-medium uppercase xsm:text-base">
              Img
            </h5>
          </div>
          <div className="p-2.5 text-center xl:p-5">
            <h5 className="text-sm font-medium uppercase xsm:text-base">
              nom
            </h5>
          </div>
          <div className="p-2.5 text-center xl:p-5">
            <h5 className="text-sm font-medium uppercase xsm:text-base">
            Email
            </h5>
          </div>
          <div className="p-2.5 text-center xl:p-5">
            <h5 className="text-sm font-medium uppercase xsm:text-base">
            telephone
            </h5>
          </div>
          <div className="p-2.5 text-center xl:p-5">
            <h5 className="text-sm font-medium uppercase xsm:text-base">
            Action
            </h5>
          </div>

        </div>

        {verif ? (
  <>
    {type_abonnement.map((item:any, index:any) => (
      <div key={index} className="grid grid-cols-3 border-b border-stroke dark:border-strokedark sm:grid-cols-5">
                <button onClick={() => detail(item?._id)}> 

        <div className="flex items-center gap-3 p-2.5 xl:p-5">
          <div className="flex-shrink-0">
            <img
              className="h-15 w-15 rounded-full object-cover object-center"
              src={`http://localhost:2000/images/coach/${item.img}`}
              alt="Brand"
              width={50}
              height={50}
            />
          </div>
        </div>
        </button>
        <div className="flex items-center justify-center p-2.5 xl:p-5">
          <p className="text-black dark:text-white">{item.Fullname}</p>
        </div>
        <div className="flex items-center justify-center p-2.5 xl:p-5">
          <p className="text-black dark:text-white">{item.compte.email}</p>
        </div>
        <div className="flex items-center justify-center p-2.5 xl:p-5">
          <p className="text-black dark:text-white">{item.phone}</p>
        </div>
        <button>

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
                  updatePeriodeByIdEtat(item._id);
                }}
              />
              <label
                className="inline-block pl-[0.15rem] hover:cursor-pointer"
                htmlFor={`flexSwitchCheckDefault_${index}`}
              ></label>
            
            </div>
          </p>
        </div>
        </button>

      </div>
    ))}
  </>
      ):(

<>
    {coursInc.map((item:any, index:any) => (
      <div key={index} className="grid grid-cols-3 border-b border-stroke dark:border-strokedark sm:grid-cols-5">
      <button onClick={() => detail(item?._id)}> 

<div className="flex items-center gap-3 p-2.5 xl:p-5">
<div className="flex-shrink-0">
  <img
    className="h-15 w-15 rounded-full object-cover object-center"
    src={`http://localhost:2000/images/coach/${item.img}`}
    alt="Brand"
    width={50}
    height={50}
  />
</div>
</div>
</button>
<div className="flex items-center justify-center p-2.5 xl:p-5">
<p className="text-black dark:text-white">{item.Fullname}</p>
</div>
<div className="flex items-center justify-center p-2.5 xl:p-5">
<p className="text-black dark:text-white">{item.compte.email}</p>
</div>
<div className="flex items-center justify-center p-2.5 xl:p-5">
<p className="text-black dark:text-white">{item.phone}</p>
</div>
<button>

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
        updatePeriodeByIdEtat(item._id);
      }}
    />
    <label
      className="inline-block pl-[0.15rem] hover:cursor-pointer"
      htmlFor={`flexSwitchCheckDefault_${index}`}
    ></label>
  
  </div>
</p>
</div>
</button>

</div>
))}
  </>
)}
</div>
  
    </div>
    </div>

  );
};
export default TableOne;