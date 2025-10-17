import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Button,Label, Modal, TextInput } from 'flowbite-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { HiPencil } from "react-icons/hi";
import { TbRubberStamp } from 'react-icons/tb';
import {
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Avatar,
  Typography,
} from "@material-tailwind/react";
import { useContext} from 'react';
import { UserDataContext } from '../App';
const Settings = () => {
  const userData = useContext(UserDataContext);

const [open , setOpen ] = useState(false)
const handleOpen = () => setOpen((cur) => !cur);  

  const navigate = useNavigate();
  const accessToken = localStorage.getItem('accessToken');
  const config = {
    headers: {
      'Authorization': accessToken,
    }
  };
  const [file1 , setSelectedFile ] = useState()
const [file , setfile] = useState() 
const [nom , setnom] = useState() 
const [prix , setprix] = useState() 
const [note , setnote] = useState() 
const [serialNumber , setserialNumber] = useState()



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




const upadtephoto = async (id:any) => {
  try {
      const formadata = new FormData()
  
  if (file1 !== undefined) {
      formadata.append("file", file1);
    }
    else {
      toast.error(
        <b>
          file Invalide
        </b>)
        return; 
    }

    await axios
      .put("http://localhost:2000/equipement/updatephoto/"+id, formadata , config)
      .then((response) => {
   { 
      console.log(response.data)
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



  const Ajouter = async (id:any) => {
    try {
        const formadata = new FormData()
    if (nom !== undefined) {
        console.log(nom)
      formadata.append("nom",nom);
    }
    else {
      toast.error(
        <b>
          nom Invalide
        </b>)
        return ; 
    }
    if (prix !== undefined) {
        console.log(prix)
      formadata.append("prix", prix);
    }
    else {
      toast.error(
        <b>
          prix Invalide
        </b>)
        return; 
    }
      if (note !== undefined) {
      formadata.append("note", note);
    }
    else {
      toast.error(
        <b>
          note Invalide
        </b>)
        return; 
    }

          if (serialNumber !== undefined) {
      formadata.append("serialNumber", serialNumber);
    }
    else {
      toast.error(
        <b>
          serialNumber Invalide
        </b>)
        return; 
    }
    if (file !== undefined) {
        formadata.append("file", file);
      }
      else {
        toast.error(
          <b>
            file Invalide
          </b>)
          return; 
      }

      await axios
        .post("http://localhost:2000/equipement/create", formadata , config)
        .then((response) => {
     { 
        console.log("this data " + response.data)
     setOpenModal(false)
     toast.success(
        <b>
          Insert Valide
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

  const [dataid , setdataid] = useState({
    prix : "" , 
    nom : "" , 
    _id : "",
    note : "" ,
    serialNumber : "" ,
    img : ""
  })
  const getById = async (id:any) => {
    try {

      await axios
        .get("http://localhost:2000/equipement/getbyid/"+id , config)
        .then((response) => {
     {     console.log(response.data)
     setdataid(response?.data);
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
  const [openModal, setOpenModal] = useState(false);
  function onCloseModal() {
    setOpenModal(false);
  }


  const [openModal1, setOpenModal1] = useState(false);
  function onCloseModal1() {
    setOpenModal1(false);
  }

  const [equipement, setequipement] = useState([
    {
        img : "" , 
        nom : "" , 
        prix : "" , 
        _id : "" , 
        serialNumber : "" ,
        note : "" ,
        isBlocked : {
          type : Boolean
        } , 
    }
  ])
  const [data, SetDate] = useState([
    {
        img : "" , 
        nom : "" , 
        prix : "" , 
        _id : "" , 
        serialNumber : "" ,
        note : "" ,
        isBlocked : {
          type : Boolean
        } , 
    }
  ])
  const gethistorique = async () => {
    try {
      await axios
        .post("http://localhost:2000/equipement/all" , {index , size} ,  config)
        .then((response) => {
          console.log(response.data)
          setequipement(response?.data);
          SetDate(response?.data)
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
  const [index,SetIndex]=useState(0)
  const [size,SetSize]=useState(2)
  useEffect(() => {
    gethistorique();
  },[index , size]);

  const updatebyidById = async (id: any) => {
    try {
  
      if (prix && !/^[0-9\s]+$/.test(prix)) {
        toast.error(
          <b>
            prix Invalide
          </b>)
          return ; 
      }

      const data = {
        nom : nom  , 
        prix : prix , 
        note : note ,
        serialNumber : serialNumber
        
      }
      console.log(data)
      const response = await axios.put(`http://localhost:2000/equipement/update/${id}`, data , config );
      toast.success(
        <b>
          modifications avec Success
        </b>
      )
      console.log(response.data);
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
  const filternum_abonnement = (param:string) => {
    if (!param) {
      SetDate(equipement);
    } else {
      const array = equipement.filter(
        ( item ) => String(item?.nom).indexOf(param) > -1
      );
     
      if (array.length > 0) {
       
        SetDate(array);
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
  
  
    return (
        <>
            <div className="mx-auto max-w-270">


                <div className="space-x-4 mb-5 p-5 relative bg-black  flex justify-end ">
  <div className='flex'>
    <button     onClick={()=>setOpenModal(true)} className="relative inline-flex items-center justify-center p-4 px-6 py-3 overflow-hidden font-medium text-white transition duration-300 ease-out border-2 border-purple-500 rounded-full shadow-md group hover:bg-meta-6">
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
            </div>
            <div className="flex flex-wrap -mx-3 mb-5">
      <div className="w-full max-w-full px-3 mb-6 mx-auto">
        <div className="relative flex-[1_auto] flex flex-col break-words min-w-0 bg-clip-border rounded-[.95rem] bg-white m-5">
          <div className="relative flex flex-col min-w-0 break-words border border-dashed bg-clip-border rounded-2xl border-stone-200 bg-light/30">
            <div className="px-9 pt-5 flex justify-between items-stretch flex-wrap min-h-[70px] pb-0 bg-transparent">
              <h3 className="flex flex-col items-start justify-center m-2 ml-0 font-medium text-xl/tight text-dark">
                <span className="mr-3 font-semibold text-dark">liste des Equipements </span>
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
                    <th className="pb-3 text-start min-w-[175px]">Index </th>

                      <th className="pb-3 text-start min-w-[175px]">Nom</th>
                      <th className="pb-3 text-start min-w-[100px]">Prix</th>
                      <th className="pb-3 text-start min-w-[100px]">serial Number</th>
                      <th className="pb-3 text-start min-w-[100px]">Note</th>


                      <th className="pb-3 text-start min-w-[100px]">État</th>

                      <th className="pb-3 pr-12 text-start min-w-[175px]">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    
                    {data.map((item, index) => (

                      <tr key={index} className="border-b border-dashed last:border-b-0" >
                
                                <td className="p-3 pr-0">
                          <span className="font-semibold text-light-inverse text-md/normal">{index}</span>
                        </td>
                        <td className="p-3 pl-0">
                          <div className="flex items-center">
                            <button onClick={()=>     { getById(item?._id)
                          setOpen(true)  
                          }
 }>

                            <div className="relative inline-block shrink-0 rounded-2xl me-3">
                               <img src={`http://localhost:2000/images/equipement/${item?.img}`} className="w-[50px] h-[50px] inline-block shrink-0 rounded-2xl" alt="" />
                            </div>
                            </button>

                            <div className="flex flex-col justify-start">
                              <a href="javascript:void(0)" className="mb-1 font-semibold transition-colors duration-200 ease-in-out text-lg/normal text-secondary-inverse hover:text-primary">{item?.nom}</a>
                            </div>
                          </div>
                        </td>

                        <td className="p-3 pr-0">
                          <span className="font-semibold text-light-inverse text-md/normal">{item.prix}</span>
                        </td>
                             <td className="p-3 pr-0">
                          <span className="font-semibold text-light-inverse text-md/normal">{item.serialNumber}</span>
                        </td>
                                               <td className="p-3 pr-0">
                          <span className="font-semibold text-light-inverse text-md/normal">{item.note}</span>
                        </td>
                        <td className="p-3 pr-0">
                        <input
  className="mr-2 mt-[0.3rem] h-3.5 w-8 appearance-none rounded-[0.4375rem] bg-green checked:bg-red before:pointer-events-none before:absolute before:h-3.5 before:w-3.5 before:rounded-full before:bg-transparent before:content-[''] after:absolute after:z-[2] after:-mt-[0.1875rem] after:h-5 after:w-5 after:rounded-full after:border-none after:bg-green after:shadow-[0_0px_3px_0_rgb(0_0_0_/_7%),_0_2px_2px_0_rgb(0_0_0_/_4%)] after:transition-[background-color_0.2s,transform_0.2s] after:content-[''] checked:after:absolute checked:after:z-[2] checked:after:-mt-[3px] checked:after:ml-[1.0625rem] checked:after:h-5 checked:after:w-5 checked:after:rounded-full checked:after:border-none checked:after:bg-red checked:after:shadow-[0_3px_1px_-2px_rgba(0,0,0,0.2),_0_2px_2px_0_rgba(0,0,0,0.14),_0_1px_5px_0_rgba(0,0,0,0.12)] checked:after:transition-[background-color_0.2s,transform_0.2s] checked:after:content-[''] hover:cursor-pointer focus:outline-none focus:ring-0 focus:before:scale-100 focus:before:opacity-[0.12] focus:before:shadow-[3px_-1px_0px_13px_rgba(0,0,0,0.6)] focus:before:transition-[box-shadow_0.2s,transform_0.2s] focus:after:absolute focus:after:z-[1] focus:after:block focus:after:h-5 focus:after:w-5 focus:after:rounded-full focus:after:content-[''] checked:focus:border-red checked:focus:bg-red checked:focus:before:ml-[1.0625rem] checked:focus:before:scale-100 checked:focus:before:shadow-[3px_-1px_0px_13px_#3b71ca] checked:focus:before:transition-[box-shadow_0.2s,transform_0.2s] dark:bg-green dark:after:bg-green dark:checked:bg-red dark:checked:after:bg-red dark:focus:before:shadow-[3px_-1px_0px_13px_rgba(255,255,255,0.4)] dark:checked:focus:before:shadow-[3px_-1px_0px_13px_#3b71ca]"
  type="checkbox"
  role="switch"
  id="flexSwitchCheckDefault"
  checked={item?.isBlocked}
  onClick={() => {
    upadteEtat(item?._id)
  }}
/>                        </td>
                        <td className="p-3 pr-0">
                              <div className="flex items-center space-x-3.5">
<label
  className="inline-block pl-[0.15rem] hover:cursor-pointer"
  htmlFor="flexSwitchCheckDefault"
/>
    <button onClick={() => { 

     getById(item?._id)
     setOpenModal1(true)

     }}>
     <div
      style={{
        backgroundColor: "#ffffff",
      }}
    >
      <HiPencil
        style={{
          color: "#64748B",
          fontSize: "22px"
        }}
      />
    </div>
    </button>
  </div>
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






      <Modal show={openModal1} size="md" onClose={onCloseModal1} popup style={{ marginTop: '60px' }}>
  <Modal.Header />
  <Modal.Body>
  <div className="space-y-6">    
    <div className="space-y-6">
    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Equipement Modification</h3>
        
    <div className="flex flex-col gap-4">
      <Label htmlFor="name" value="Nom" color="gray" />
      <TextInput
      defaultValue={dataid.nom}        
        id="name"
        onChange={(event:any) =>{
          console.log(event.target.value)
          setnom(event.target.value)}}  
          required
        color="gray"
      />
    </div>
  </div>
          <div className="flex flex-col gap-4">
      <Label htmlFor="name" value="Prix" color="gray" />
      <TextInput
        id="name"
defaultValue={dataid.prix}        
onChange={(event:any) =>{
  console.log(event.target.value)
  setprix(event.target.value)}}        required
        type='Number'
        color="gray"
      />
         </div>

                   <div className="flex flex-col gap-4">
      <Label htmlFor="name" value="note" color="gray" />
      <TextInput
        id="note"
defaultValue={dataid.note}        
onChange={(event:any) =>{
  setnote(event.target.value)}}        required
        color="gray"
      />
         </div>
  </div>

  
                   <div className="flex flex-col gap-4">
      <Label htmlFor="serialNumber" value="serial Number" color="gray" />
      <TextInput
        id="note"
defaultValue={dataid.serialNumber}        
onChange={(event:any) =>{
  setserialNumber(event.target.value)}}        required
        color="gray"
      />
         </div>
</Modal.Body>
{userData?.isBlocked === false ? (
    <div>
    <h3 className="text-2xl font-bold text-red dark:text-red " style={{ color: 'red' }}>you don't have permission to access this resource</h3>
  </div>

) : (

<Modal.Footer>
  <Button onClick={() => {
  setOpenModal1(false) } 
  } style={{ backgroundColor: 'red', float: 'right', color: 'white' }}>
    Decline
  </Button>
  
  <Button onClick={ ()=> 
      updatebyidById(dataid._id)
  } style={{ backgroundColor: '#04AA6D', float: 'right', color: 'white' }}>
    Ajouter
  </Button>
</Modal.Footer>
)}

</Modal>

  <Modal show={openModal} size="md" onClose={onCloseModal} popup style={{ marginTop: '60px' }}>
  <Modal.Header />
  <Modal.Body>
  <div className="space-y-6">    
    <div className="space-y-6">
    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Equipement Ajouter</h3>
        
    <div className="flex flex-col gap-4">
      <Label htmlFor="name" value="Nom" color="gray" />
      <TextInput
        id="name"
        placeholder='saisir   le nom de l"equipement' 
        onChange={(event:any) =>{
          console.log(event.target.value)
          setnom(event.target.value)}}
        required
        color="gray"
      />
    </div>
  </div>
          <div className="flex flex-col gap-4">
      <Label htmlFor="name" value="Prix" color="gray" />
      <TextInput
        id="name"
        placeholder='Saisir le prix ' 
        onChange={(event:any) => {
          console.log(event.target.value)
          setprix(event.target.value)}}
        required
        type='Number'
        color="gray"
      />
         </div>

                   <div className="flex flex-col gap-4">
      <Label htmlFor="name" value="serial Number" color="gray" />
      <TextInput
        id="name"
        placeholder=' Saisir le  serialNumber ' 
        onChange={(event:any) => {
          setserialNumber(event.target.value)}}
        required
        color="gray"
      />
         </div> 

                            <div className="flex flex-col gap-4">
      <Label htmlFor="name" value="serial Note" color="gray" />
      <TextInput
        id="name"
        placeholder=' Saisir  une note  ' 
        onChange={(event:any) => {
          setnote(event.target.value)}}
        required
        color="gray"
      />
         </div> 

    <div className="flex items-center justify-center w-full">
    <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <svg className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
            </svg>
            <p className="mb-2 text-sm text-gray-500 dark:text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
        </div>
        <input id="dropzone-file" type="file" className="hidden" 
         onChange={(e:any) => {
          console.log(e.target.files[0])
          setfile(e.target.files[0])
        }}/>
    </label>
</div> 
  </div>
</Modal.Body>
{userData?.isBlocked === false ? (
    <div>
    <h3 className="text-2xl font-bold text-red dark:text-red " style={{ color: 'red' }}>you don't have permission to access this resource</h3>
  </div>
): ( 

<Modal.Footer>
  <Button onClick={() => {
  setOpenModal(false) } 
  } style={{ backgroundColor: 'red', float: 'right', color: 'white' }}>
    Decline
  </Button>
  
  <Button onClick={
      Ajouter
  } style={{ backgroundColor: '#04AA6D', float: 'right', color: 'white' }}>
    Ajouter
  </Button>
</Modal.Footer>
)}
</Modal>



<Dialog size="xxl" open={open} handler={handleOpen}>
<DialogHeader className="justify-between">
  <div className="flex items-center gap-3">
    <Avatar
      size="sm"
      variant="circular"
      alt="tania andrew"
      src={`http://localhost:2000/images/equipement/${dataid?.img}`}     />
    <div className="-mt-px flex flex-col">
      <Typography
        variant="small"
        color="blue-gray"
        className="font-medium"
      >
        {dataid.nom}
      </Typography>
      <Typography
        variant="small"
        color="gray"
        className="text-xs font-normal"
      >
        {dataid.prix}
      </Typography>
    </div>
  </div>
  <div className="flex items-center gap-2">
<label htmlFor="file-upload" className="cursor-pointer bg-yellow-300 text-black rounded-md px-3 py-1 flex items-center text-sm"> {/* Added 'text-black' and 'text-sm' classes */}
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
  Select File
  <input
    id="file-upload"
    type="file"
    className="hidden" 
    onChange={(event:any) =>{ 
      setSelectedFile(event.target.files[0])
      }}
  />
</label>
</div>
</DialogHeader>
 <DialogBody>
 {file1 ? (
  <div className="object-cover object-center flex justify-center items-center">

    <img
        src={URL.createObjectURL(file1)}
        className="object-cover object-center"
        alt="Uploaded File"
        width={460}
        height={100}
    />
      </div>
) : (
    <div className="object-cover object-center flex justify-center items-center">
        <img
                              src={`http://localhost:2000/images/equipement/${dataid?.img}`} 
                               alt="Coach Image"
            width={460}
            height={100}
        />
    </div>
)}

</DialogBody>
{userData?.isBlocked === false ? (
    <div>
    <h3 className="text-2xl font-bold text-red dark:text-red " style={{ color: 'red' }}>vous n'êtes pas autorisé à accéder à cette ressource</h3>
  </div>

):(
<DialogFooter className="justify-between">
  <div className="flex items-center gap-16">
    <div>
    <Button
    size="sm"
    color="blue-gray"
    className="mr-5 flex items-center"
    onClick={()=>setOpen(false)}
  >
    Annuler
  </Button>
    </div>
  </div>
  <Button
  onClick={()=>{
    setOpen(false)
    upadtephoto(dataid._id)
   }}
    size="sm"
    color="blue-gray"
    className="mr-5 flex items-center"
  >
    Save
  </Button>
</DialogFooter>
)} 


</Dialog>

    </div>
        </>
    );
};

export default Settings;
