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
    const [index,SetIndex]=useState(0)
const [size,SetSize]=useState(2)

const [index1,SetIndex1]=useState(0)
const [size1,SetSize1]=useState(2)

    const updatePeriodeByIdEtatcoach = async (id:any) => {
      try {
        await axios
          .put("http://localhost:2000/coach/updateEtatcoach/"+id ,  {
            isBlocked : true
          } , config)
          .then(() => {
  
          });
          setTimeout(() => {
            toast.success(
              <b>
                Modifier Coach  avec succès
              </b>
            );
          }, 10);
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
  const updatePeriodeByIdEtat = async (id:any) => {
    try {
      await axios
        .put("http://localhost:2000/responsable/updateEtatresponsable/"+id ,  {
          isBlocked : true
        } , config)
        .then(() => {
            toast.success(
                <b>
                  Modifier responsable  avec succès
                </b>
              );
        });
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
const detail= (id:any) => {
    navigate(`/Profile_responsable` ,  { state: { id }});
}
const detailCoach= (id:any) => {
  navigate(`/profile` ,  { state: { id }});
}
const [data2 , SetDate2] = useState([{
  _id : "" , 
  Fullname : "" , 
  phone : "" , 
  compte : {
    email : ""
  }, 
  isBlocked : "" , 
  img : ""
}])
const [data3 , SetDate3] = useState([{
  _id : "" , 
  Fullname : "" , 
  phone : "" , 
  compte : {
    email : ""
  }, 
  isBlocked : "" , 
  img : ""
}])
const [data, setData] = useState({ responsable: [
  {
    _id : "" , 
    Fullname : "" , 
    phone : "" , 
    compte : {
      email : ""
    }, 
    isBlocked : "" , 
    img : ""
  }
], coaches: [{
_id : "" , 
  Fullname : "" , 
  phone : "" , 
  compte : {
    email : ""
  }, 
  isBlocked : "" , 
  img : ""
}] });

const fetchData = async () => {
  if (!accessToken) {
    console.log("Access token is missing.");
    return;
  }

  try {
    const [resResponse, coachesResponse] = await Promise.all([
      axios.post("http://localhost:2000/responsable/all",{
        index : index1 , size : size1
      } ,  config),
      axios.post("http://localhost:2000/coach/all", {
        index , size 
      } , config)
    ]);

    console.log(resResponse.data);
    console.log(coachesResponse.data);

    setData({
      responsable: resResponse.data,
      coaches: coachesResponse.data
    });
    SetDate2(coachesResponse.data)
    SetDate3(resResponse.data)

  } catch (error:any) {
    if (error.response && error.response.data && error.response.data.msg === "Invalid Authentication") {
      localStorage.removeItem('accessToken');
      navigate("/");
    } else {
      console.log(error);
    }
  }
};

useEffect(() => {
  fetchData();
  stuffall()
}, [index  , size  , index1 , size1]);
  


const filternum_abonnement = (param:string) => {
    if (!param) {
      SetDate2(data.coaches);
    } else {
      const array = data.coaches.filter(
        ( item ) => String(item?.phone).indexOf(param) > -1
      );
     
      if (array.length > 0) {
       
        SetDate2(array);
        return array;
      } else {
        alert("not found");
      }
    }
  };

  const Searche=(e:any)=>{
    const { value } = e.target;
    filternum_abonnement(value)
  }
  const [View1Pagination,SetView1Pagination]=useState(true)
const [View2Pagination,SetView2Pagination]=useState(false)
const HandleClickPagination=(event: React.MouseEvent<HTMLButtonElement>)=>{
    event.preventDefault();
    const element=event.target as HTMLButtonElement;
    SetIndex(parseInt(element.value))
  }
    const OnchageSelectPagination=(e:any)=>{
      const { value } = e.target;
      SetSize(parseInt(value))
    }




    const filternum_abonnement1 = (param:string) => {
      if (!param) {
        SetDate3(data.responsable);
      } else {
        const array = data.responsable.filter(
          ( item ) => String(item?.phone).indexOf(param) > -1
        );
       
        if (array.length > 0) {
         
          SetDate3(array);
          return array;
        } else {
          alert("not found");
        }
      }
    };
  
    const Searche1=(e:any)=>{
      const { value } = e.target;
      filternum_abonnement1(value)
    }
    const [View1Pagination1,SetView1Pagination1]=useState(true)
  const [View2Pagination1,SetView2Pagination1]=useState(false)
  const HandleClickPagination1=(event: React.MouseEvent<HTMLButtonElement>)=>{
      event.preventDefault();
      const element=event.target as HTMLButtonElement;
      SetIndex1(parseInt(element.value))
    }
      const OnchageSelectPagination1=(e:any)=>{
        const { value } = e.target;
        SetSize1(parseInt(value))
      }



      const stuffall = async () => {
        
      
        try {
          const all= await axios.get("http://localhost:2000/responsable/stuff")
       console.log(all?.data)
      
         
      
        } catch (error:any) {
          if (error.response && error.response.data && error.response.data.msg === "Invalid Authentication") {
            localStorage.removeItem('accessToken');
            navigate("/");
          } else {
            console.log(error);
          }
        }
      };


  return (
    <div>
    <div className="space-x-4 mb-5 p-5 relative bg-black  flex justify-end ">
<div className='flex'>
 <button     onClick={()=> navigate("/stuff2")} className="relative inline-flex items-center justify-center p-4 px-6 py-3 overflow-hidden font-medium text-white transition duration-300 ease-out border-2 border-purple-500 rounded-full shadow-md group hover:bg-meta-6">
   <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-purple-500 group-hover:translate-x-0 ease">
     <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
     </svg>
   </span>
   <span className="absolute flex items-center justify-center w-full h-full text-white transition-all duration-300 transform group-hover:translate-x-full ease">Ajouter</span>
   <span className="relative invisible">Ajouter un Stuff</span>
 </button>
</div>

</div>



<div className="flex flex-wrap -mx-3 mb-5">
      <div className="w-full max-w-full px-3 mb-6 mx-auto">
        <div className="relative flex-[1_auto] flex flex-col break-words min-w-0 bg-clip-border rounded-[.95rem] bg-white m-5">
          <div className="relative flex flex-col min-w-0 break-words border border-dashed bg-clip-border rounded-2xl border-stone-200 bg-light/30">
            <div className="px-9 pt-5 flex justify-between items-stretch flex-wrap min-h-[70px] pb-0 bg-transparent">
              <h3 className="flex flex-col items-start justify-center m-2 ml-0 font-medium text-xl/tight text-dark">
                <span className="mr-3 font-semibold text-dark">Liste des Coachs</span>
                <span className="mt-1 font-medium text-secondary-dark text-lg/normal"></span>
              </h3>
              <div className="relative flex flex-wrap items-center my-2">
                <input
                  type="text"
                  placeholder="Search projects"
                  
                  onChange={(e) =>Searche(e)}
                  className="px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-primary"
                />
              </div>
            </div>
            <div className="flex-auto block py-8 pt-6 px-9">
              <div className="overflow-x-auto">
                <table className="w-full my-0 align-middle text-dark border-neutral-200">
                  <thead className="align-bottom">
                    <tr className="font-semibold text-[0.95rem] text-secondary-dark">
                    <th className="pb-3 pr-12 text-end min-w-[100px]">index	</th>
                      <th className="pb-3 text-start min-w-[100px]">Nom</th>
                      <th className="pb-3 text-start min-w-[100px]">N°Téléphone</th>
                      <th className="pb-3 pr-12  min-w-[100px]">Email</th>
                   <th className="pb-3 pr-12  min-w-[100px]">État</th>
                      <th className="pb-3 pr-12  min-w-[100px]">Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data2.map((item:any, index:any) => (
                      <tr key={index} className="border-b border-dashed last:border-b-0">
                                                <td className="p-3 pr-0 ">
                                <span className="font-semibold text-light text-md/normal">{index}</span>
                              </td>
                        <td className="p-3 pl-0">
                          <button onClick={()=> detailCoach(item?._id)}>

                          <div className="flex items-center">
                            <div className="relative inline-block shrink-0 rounded-2xl me-3">
                              <img               src={`http://localhost:2000/images/coach/${item.img}`}
 className="w-[50px] h-[50px] inline-block shrink-0 rounded-2xl" alt="" />
                            </div>
                            <div className="flex flex-col justify-start">
                              <a href="javascript:void(0)" className="mb-1 font-semibold transition-colors duration-200 ease-in-out text-lg/normal text-secondary-inverse hover:text-primary">{item?.Fullname}</a>
                            </div>
                          </div>
                          </button>

                        </td>
                        <td className="p-3 pr-0">
                          <span className="font-semibold text-light-inverse text-md/normal">{item?.phone}
                        </span>
                        </td>
                        <td className="p-3 pr-0 ">
                                <span className="font-semibold text-light text-md/normal">  {item.compte.email}</span>
                              </td>
                              <td className="p-3 pr-0">
                              <span className="font-semibold text-light text-md/normal"> 
                              <input
  className="mr-2 mt-[0.3rem] h-3.5 w-8 appearance-none rounded-[0.4375rem] bg-green checked:bg-red before:pointer-events-none before:absolute before:h-3.5 before:w-3.5 before:rounded-full before:bg-transparent before:content-[''] after:absolute after:z-[2] after:-mt-[0.1875rem] after:h-5 after:w-5 after:rounded-full after:border-none after:bg-green after:shadow-[0_0px_3px_0_rgb(0_0_0_/_7%),_0_2px_2px_0_rgb(0_0_0_/_4%)] after:transition-[background-color_0.2s,transform_0.2s] after:content-[''] checked:after:absolute checked:after:z-[2] checked:after:-mt-[3px] checked:after:ml-[1.0625rem] checked:after:h-5 checked:after:w-5 checked:after:rounded-full checked:after:border-none checked:after:bg-red checked:after:shadow-[0_3px_1px_-2px_rgba(0,0,0,0.2),_0_2px_2px_0_rgba(0,0,0,0.14),_0_1px_5px_0_rgba(0,0,0,0.12)] checked:after:transition-[background-color_0.2s,transform_0.2s] checked:after:content-[''] hover:cursor-pointer focus:outline-none focus:ring-0 focus:before:scale-100 focus:before:opacity-[0.12] focus:before:shadow-[3px_-1px_0px_13px_rgba(0,0,0,0.6)] focus:before:transition-[box-shadow_0.2s,transform_0.2s] focus:after:absolute focus:after:z-[1] focus:after:block focus:after:h-5 focus:after:w-5 focus:after:rounded-full focus:after:content-[''] checked:focus:border-red checked:focus:bg-red checked:focus:before:ml-[1.0625rem] checked:focus:before:scale-100 checked:focus:before:shadow-[3px_-1px_0px_13px_#3b71ca] checked:focus:before:transition-[box-shadow_0.2s,transform_0.2s] dark:bg-green dark:after:bg-green dark:checked:bg-red dark:checked:after:bg-red dark:focus:before:shadow-[3px_-1px_0px_13px_rgba(255,255,255,0.4)] dark:checked:focus:before:shadow-[3px_-1px_0px_13px_#3b71ca]"
  type="checkbox"
  role="switch"
  id="flexSwitchCheckDefault"
  checked={item?.isBlocked}
  onClick={() => {
    console.log(item?._id)
    updatePeriodeByIdEtatcoach(item?._id)
  }}
/>
                              </span>
                              </td>
                              <td className="p-3 pr-0">
                              <span className="font-semibold text-light text-md/normal">Coach
</span>
                              </td>
                     </tr>
                    ))}

                  </tbody>
                </table>
              </div>
              <div className=' flex flex-wrap items-center intro-y sm:flex-row sm:flex-nowrap mt-3'>
<nav aria-label="Page navigation example " className='w-full sm:w-auto sm:mr-auto'>
  { View1Pagination && (
  <ul className="inline-flex -space-x-px text-sm">

  <li>
    <button 
   value={1} onClick={HandleClickPagination}
    className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">1</button>
  </li>
  <li>
    <button 
   value={2} onClick={HandleClickPagination}
    className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">2</button>
  </li>
  <li>
    <button 
      value={3} onClick={HandleClickPagination}
    aria-current="page" className="flex items-center justify-center px-3 h-8 text-blue-600 border border-gray-300 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 dark:border-gray-700 dark:bg-gray-700 dark:text-white">3</button>
  </li>
  <li>
    <button 
   value={4} onClick={HandleClickPagination}
    className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">4</button>
  </li>
  <li>
    <button 
     value={5} onClick={HandleClickPagination}
    className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">5</button>
  </li>
  <li>
    <button 
    onClick={()=>{
      SetView1Pagination(false)
      SetView2Pagination(true)
      SetIndex(6)
    }}
    
    className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-e-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">Next</button>
  </li>
</ul>
  )}


  {
    View2Pagination && (
      <ul className="inline-flex -space-x-px text-sm">
      <li>
        <button  
        onClick={()=>{
          SetIndex(5)
          SetView1Pagination(true)
          SetView2Pagination(false)
        }}
        className="flex items-center justify-center px-3 h-8 ms-0 leading-tight text-gray-500 bg-white border border-e-0 border-gray-300 rounded-s-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">Previous</button>
      </li>
      <li>
        <button 
       value={6} onClick={HandleClickPagination}
        className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">6</button>
      </li>
      <li>
        <button 
       value={7} onClick={HandleClickPagination}
        className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">7</button>
      </li>
      <li>
        <button 
          value={8} onClick={HandleClickPagination}
        aria-current="page" className="flex items-center justify-center px-3 h-8 text-blue-600 border border-gray-300 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 dark:border-gray-700 dark:bg-gray-700 dark:text-white">8</button>
      </li>
      <li>
        <button 
       value={9} onClick={HandleClickPagination}
        className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">9</button>
      </li>
      <li>
        <button 
         value={10} onClick={HandleClickPagination}
        className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">10</button>
      </li>
    </ul>)}

</nav>
<select className='w-20 mt-3 sm:mt-0'
onChange={OnchageSelectPagination}>
  <option value={2}>50</option>
  <option value={4}>100</option>
  <option value={6}>150</option>
  <option value={10}>200</option>
</select>
</div>
          
            </div>
          </div>
        </div>
      </div>
    </div>


    
<div className="flex flex-wrap -mx-3 mb-5">
      <div className="w-full max-w-full px-3 mb-6 mx-auto">
        <div className="relative flex-[1_auto] flex flex-col break-words min-w-0 bg-clip-border rounded-[.95rem] bg-white m-5">
          <div className="relative flex flex-col min-w-0 break-words border border-dashed bg-clip-border rounded-2xl border-stone-200 bg-light/30">
            <div className="px-9 pt-5 flex justify-between items-stretch flex-wrap min-h-[70px] pb-0 bg-transparent">
              <h3 className="flex flex-col items-start justify-center m-2 ml-0 font-medium text-xl/tight text-dark">
                <span className="mr-3 font-semibold text-dark">Liste des Responsables</span>
                <span className="mt-1 font-medium text-secondary-dark text-lg/normal"></span>
              </h3>
              <div className="relative flex flex-wrap items-center my-2">
                <input
                  type="text"
                  placeholder="Search projects"
                  
                  onChange={(e) => Searche1(e)}
                  className="px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-primary"
                />
              </div>
            </div>
            <div className="flex-auto block py-8 pt-6 px-9">
              <div className="overflow-x-auto">
                <table className="w-full my-0 align-middle text-dark border-neutral-200">
                  <thead className="align-bottom">
                    <tr className="font-semibold text-[0.95rem] text-secondary-dark">
                    <th className="pb-3 pr-12 text-end min-w-[100px]">index	</th>
                      <th className="pb-3 text-start min-w-[100px]">Nom</th>
                      <th className="pb-3 text-start min-w-[100px]">N°Téléphone</th>
                      <th className="pb-3 pr-12  min-w-[100px]">Email</th>
                   <th className="pb-3 pr-12  min-w-[100px]">État</th>
                      <th className="pb-3 pr-12  min-w-[100px]">Role</th>
                    </tr>
                  </thead>
                  <tbody>
{data3.map((item:any, index:any) => (
                      <tr key={index} className="border-b border-dashed last:border-b-0">
                                                <td className="p-3 pr-0 ">
                                <span className="font-semibold text-light text-md/normal">{index}</span>
                              </td>
                        <td className="p-3 pl-0">
                          <button onClick={()=> detail(item?._id)}>

                          <div className="flex items-center">
                            <div className="relative inline-block shrink-0 rounded-2xl me-3">
                              <img               src={`http://localhost:2000/images/responsable/${item.img}`}
 className="w-[50px] h-[50px] inline-block shrink-0 rounded-2xl" alt="" />
                            </div>
                            <div className="flex flex-col justify-start">
                              <a href="javascript:void(0)" className="mb-1 font-semibold transition-colors duration-200 ease-in-out text-lg/normal text-secondary-inverse hover:text-primary">{item?.Fullname}</a>
                            </div>
                          </div>
                          </button>

                        </td>
                        <td className="p-3 pr-0">
                          <span className="font-semibold text-light-inverse text-md/normal">{item?.phone}
                        </span>
                        </td>
                        <td className="p-3 pr-0 ">
                                <span className="font-semibold text-light text-md/normal">  {item.compte.email}</span>
                              </td>
                              <td className="p-3 pr-0">
                              <span className="font-semibold text-light text-md/normal"> 
                              <input
  className="mr-2 mt-[0.3rem] h-3.5 w-8 appearance-none rounded-[0.4375rem] bg-green checked:bg-red before:pointer-events-none before:absolute before:h-3.5 before:w-3.5 before:rounded-full before:bg-transparent before:content-[''] after:absolute after:z-[2] after:-mt-[0.1875rem] after:h-5 after:w-5 after:rounded-full after:border-none after:bg-green after:shadow-[0_0px_3px_0_rgb(0_0_0_/_7%),_0_2px_2px_0_rgb(0_0_0_/_4%)] after:transition-[background-color_0.2s,transform_0.2s] after:content-[''] checked:after:absolute checked:after:z-[2] checked:after:-mt-[3px] checked:after:ml-[1.0625rem] checked:after:h-5 checked:after:w-5 checked:after:rounded-full checked:after:border-none checked:after:bg-red checked:after:shadow-[0_3px_1px_-2px_rgba(0,0,0,0.2),_0_2px_2px_0_rgba(0,0,0,0.14),_0_1px_5px_0_rgba(0,0,0,0.12)] checked:after:transition-[background-color_0.2s,transform_0.2s] checked:after:content-[''] hover:cursor-pointer focus:outline-none focus:ring-0 focus:before:scale-100 focus:before:opacity-[0.12] focus:before:shadow-[3px_-1px_0px_13px_rgba(0,0,0,0.6)] focus:before:transition-[box-shadow_0.2s,transform_0.2s] focus:after:absolute focus:after:z-[1] focus:after:block focus:after:h-5 focus:after:w-5 focus:after:rounded-full focus:after:content-[''] checked:focus:border-red checked:focus:bg-red checked:focus:before:ml-[1.0625rem] checked:focus:before:scale-100 checked:focus:before:shadow-[3px_-1px_0px_13px_#3b71ca] checked:focus:before:transition-[box-shadow_0.2s,transform_0.2s] dark:bg-green dark:after:bg-green dark:checked:bg-red dark:checked:after:bg-red dark:focus:before:shadow-[3px_-1px_0px_13px_rgba(255,255,255,0.4)] dark:checked:focus:before:shadow-[3px_-1px_0px_13px_#3b71ca]"
  type="checkbox"
  role="switch"
  id="flexSwitchCheckDefault"
  checked={item?.isBlocked}
  onClick={() => {
    console.log(item?._id)
    updatePeriodeByIdEtat(item?._id)
  }}
/>
                              </span>
                              </td>
                              <td className="p-3 pr-0">
                              <span className="font-semibold text-light text-md/normal">Responsable
</span>
                              </td>
                     </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className=' flex flex-wrap items-center intro-y sm:flex-row sm:flex-nowrap mt-3'>
<nav aria-label="Page navigation example " className='w-full sm:w-auto sm:mr-auto'>
  { View1Pagination1 && (
  <ul className="inline-flex -space-x-px text-sm">

  <li>
    <button 
   value={1} onClick={HandleClickPagination1}
    className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">1</button>
  </li>
  <li>
    <button 
   value={2} onClick={HandleClickPagination1}
    className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">2</button>
  </li>
  <li>
    <button 
      value={3} onClick={HandleClickPagination1}
    aria-current="page" className="flex items-center justify-center px-3 h-8 text-blue-600 border border-gray-300 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 dark:border-gray-700 dark:bg-gray-700 dark:text-white">3</button>
  </li>
  <li>
    <button 
   value={4} onClick={HandleClickPagination1}
    className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">4</button>
  </li>
  <li>
    <button 
     value={5} onClick={HandleClickPagination1}
    className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">5</button>
  </li>
  <li>
    <button 
    onClick={()=>{
      SetView1Pagination1(false)
      SetView2Pagination1(true)
      SetIndex1(6)
    }}
    
    className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-e-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">Next</button>
  </li>
</ul>
  )}


  {
    View2Pagination1 && (
      <ul className="inline-flex -space-x-px text-sm">
      <li>
        <button  
        onClick={()=>{
          SetIndex1(5)
          SetView1Pagination1(true)
          SetView2Pagination1(false)
        }}
        className="flex items-center justify-center px-3 h-8 ms-0 leading-tight text-gray-500 bg-white border border-e-0 border-gray-300 rounded-s-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">Previous</button>
      </li>
      <li>
        <button 
       value={6} onClick={HandleClickPagination1}
        className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">6</button>
      </li>
      <li>
        <button 
       value={7} onClick={HandleClickPagination1}
        className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">7</button>
      </li>
      <li>
        <button 
          value={8} onClick={HandleClickPagination1}
        aria-current="page" className="flex items-center justify-center px-3 h-8 text-blue-600 border border-gray-300 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 dark:border-gray-700 dark:bg-gray-700 dark:text-white">8</button>
      </li>
      <li>
        <button 
       value={9} onClick={HandleClickPagination1}
        className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">9</button>
      </li>
      <li>
        <button 
         value={10} onClick={HandleClickPagination1}
        className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">10</button>
      </li>
    </ul>)}

</nav>
<select className='w-20 mt-3 sm:mt-0'
onChange={OnchageSelectPagination1}>
  <option value={2}>50</option>
  <option value={4}>100</option>
  <option value={6}>150</option>
  <option value={10}>200</option>
</select>
</div>
            </div>
          </div>
        </div>
      </div>
    </div>


</div>


  );
};
export default TableOne;