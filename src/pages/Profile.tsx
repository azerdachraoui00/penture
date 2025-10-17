import { useLocation, useNavigate } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import CoverOne from '../images/cover/cover-01.png';
import { useEffect,  useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import Select from "react-select";
import React from 'react';
import 'react-image-crop/dist/ReactCrop.css';
import {
  Button,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Avatar,
  Typography} from "@material-tailwind/react";
const Profile = () => {
  const navigate = useNavigate();
  const accessToken = localStorage.getItem('accessToken');
  const config = {
    headers: {
      'Authorization': accessToken,
    }
  };
  const [file,setSelectedFile]=useState<any>(null);
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen((cur) => !cur);  
  const [cours, setcours] = useState([]);
  const getAllTypesab = async () => {
    try {
      await axios.get(process.env.API_URL+"/cours/getall" , config ).then((response:any) => {
        setcours(response?.data);
        console.log(cours)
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
  useEffect(() => {
    getAllTypesab();
  },[]);
  const Hotels = cours.map((item: any) => ({
    value: item._id,
    label: item.Fullname
  }));
  const [selectedOptions, setSelectedOptions] = useState<any[]>([]); 
  const [select , setselect] = useState<any[]>([]); 

  let ch1: { label: string }[] = []; 
  let  ch2 = ""
  
  const setHandle = (e: any) => {
      setSelectedOptions(Array.isArray(e) ? e.map((hotel: any) => ({ value: hotel.value, label: hotel.label })) : []);
      setselect(Array.isArray(e) ? e.map((hotel: any) => hotel.value) : [])
      console.log(Array.isArray(e) ? e.map((hotel: any) => hotel.value) : [])

      ch1 = Array.isArray(e) ? e.map((hotel: any) => ({ label: hotel.label })) : [];
  
      ch1.forEach((item: any) => {
          ch2 = ch2 +" "+ item.label
      });
      setch(ch2)
  };
  const { state } = useLocation();
  const [coach, setcoach] = useState({
    img : "" ,
    cour : { 
      Fullname : "" ,
      id : "" , 
    } , 
    compte : {
      email : ""
    }, 
    Fullname : "" ,
    description : "" , 
    experience : "",
    phone : "" , 
    Sexe : ""
  });
  const [ch, setch] = useState<String>();
  const getCoach = async () => {
    try {
  let ch = ""
      await axios.get("http://localhost:2000/coach/getbyid/"+state.id , config).then((response) => {
        setcoach(response?.data);
        const chcoach = response.data.cour.map((item:any) => {
           ch = ch + " "+item.nom.Fullname;
        });
        setch(ch)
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
  useEffect(() => {
    getCoach();
  },[]);

  
  const uploadphoto = async () => {
    try {
      const formdata = new FormData();
      if (file) {
        formdata.append("file", file);
      }
      const response = await axios.put(
        "http://localhost:2000/coach/updatecoach/" + state.id,
        formdata , config
      );
      toast.success(
        <b>
          Modification coach avec succès
        </b>
      );
      console.log("Response data:", response.data); 
    } catch (error:any) {
      if (error.response.status === 404 ) {
        toast.error(
          <b>
 Le téléphone est déjà existe     </b>
        );
      }else {
        console.log(error);

      }
    }
  };
  const [isEditingemail, setIsEditingemail] = useState(false);
  const [email , setemail] = useState()
  const handleBluremail = () => {
    setIsEditingemail(false);
  };
  const handleDoubleClickemail = () => {
    setIsEditingemail(true);
  };
  const [isEditingex, setIsEditingemailex] = useState(false);
  const [experience , setexperience] = useState()
  const handleBlurex = () => {
    setIsEditingemailex(false);
  };
  const handleDoubleClickex = () => {
    setIsEditingemailex(true);
  };
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState();
  const handleDoubleClick = () => {
    setIsEditing(true);
  };
  const handleChange = (e:any) => {
    setValue(e.target.value);
  };
  const handleBlur = () => {
    setIsEditing(false);
  };
  const [isEditingbio, setIsEditingbio] = useState(false);
  const [valuebio, setValuebio] = useState();
  const handleDoubleClickbio = () => {
    setIsEditingbio(true);
  };
  const handleBlurbio = () => {
    setIsEditingbio(false);
  };
  const [isEditingcour, setIsEditingcour] = useState(false);
  const handleDoubleClickcour = () => {
    setIsEditingcour(true);
  };
  const handleBlurcour = () => {
    setIsEditingcour(false);
  };
  const [isEditingphone, setIsEditingphone] = useState(false);
  const [phone, setphone] = useState();
  const handleDoubleClickphone = () => {
    setIsEditingphone(true);
  };
  const handleBlurphone = () => {
    setIsEditingphone(false);
  };
  const data  = {
    Fullname : value , 
    email : email  , 
    experience : experience , 
    description : valuebio , 
    phone : phone , 
    cour : select.toString() , 
  }

  const uploadcoach = async () => {
    try { 
       console.log(data)
      console.log(select)
       const response = await axios.put(
      "http://localhost:2000/coach/updatecoachprofile/" +state.id,data, config
      );
      toast.success(
         <b>
           Modification coach avec succès
         </b>
       );
      console.log("Response data:", response.data); 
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
  return (
    <>
      <Breadcrumb pageName="Profile" />
      <div className="overflow-hidden rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
        <div className="relative z-20 h-35 md:h-65">
          <img
            src={CoverOne}
            alt="profile cover"
            className="h-full w-full rounded-tl-sm rounded-tr-sm object-cover object-center"
          />
        </div>
        <div className="px-4 pb-6 text-center lg:pb-8 xl:pb-11.5">
          <div className="relative z-30 mx-auto -mt-22 h-30 w-full max-w-30 rounded-full bg-white/20 p-1 backdrop-blur sm:h-44 sm:max-w-44 sm:p-3">
            <div className="relative drop-shadow-2">
            <div className="flex-shrink-0">
              <img
              className="h-40 w-40 rounded-full object-cover object-center"
              src={`http://localhost:2000/images/coach/${coach.img}`}
              alt="Brand"
              width={50}
              height={50}
            /> </div>
          <button
          className="absolute bottom-0 right-0 flex h-8.5 w-8.5 cursor-pointer items-center justify-center rounded-full bg-meta-6 text-white hover:bg-opacity-90 sm:bottom-2 sm:right-2"
                onClick={()=>setOpen(true)}>
              <label
                htmlFor="profile"            
            >  
                <svg
                  className="fill-current"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M4.76464 1.42638C4.87283 1.2641 5.05496 1.16663 5.25 1.16663H8.75C8.94504 1.16663 9.12717 1.2641 9.23536 1.42638L10.2289 2.91663H12.25C12.7141 2.91663 13.1592 3.101 13.4874 3.42919C13.8156 3.75738 14 4.2025 14 4.66663V11.0833C14 11.5474 13.8156 11.9925 13.4874 12.3207C13.1592 12.6489 12.7141 12.8333 12.25 12.8333H1.75C1.28587 12.8333 0.840752 12.6489 0.512563 12.3207C0.184375 11.9925 0 11.5474 0 11.0833V4.66663C0 4.2025 0.184374 3.75738 0.512563 3.42919C0.840752 3.101 1.28587 2.91663 1.75 2.91663H3.77114L4.76464 1.42638ZM5.56219 2.33329L4.5687 3.82353C4.46051 3.98582 4.27837 4.08329 4.08333 4.08329H1.75C1.59529 4.08329 1.44692 4.14475 1.33752 4.25415C1.22812 4.36354 1.16667 4.51192 1.16667 4.66663V11.0833C1.16667 11.238 1.22812 11.3864 1.33752 11.4958C1.44692 11.6052 1.59529 11.6666 1.75 11.6666H12.25C12.4047 11.6666 12.5531 11.6052 12.6625 11.4958C12.7719 11.3864 12.8333 11.238 12.8333 11.0833V4.66663C12.8333 4.51192 12.7719 4.36354 12.6625 4.25415C12.5531 4.14475 12.4047 4.08329 12.25 4.08329H9.91667C9.72163 4.08329 9.53949 3.98582 9.4313 3.82353L8.43781 2.33329H5.56219Z"
                    fill=""
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M7.00004 5.83329C6.03354 5.83329 5.25004 6.61679 5.25004 7.58329C5.25004 8.54979 6.03354 9.33329 7.00004 9.33329C7.96654 9.33329 8.75004 8.54979 8.75004 7.58329C8.75004 6.61679 7.96654 5.83329 7.00004 5.83329ZM4.08337 7.58329C4.08337 5.97246 5.38921 4.66663 7.00004 4.66663C8.61087 4.66663 9.91671 5.97246 9.91671 7.58329C9.91671 9.19412 8.61087 10.5 7.00004 10.5C5.38921 10.5 4.08337 9.19412 4.08337 7.58329Z"
                    fill=""
                  />

                </svg>

              </label>
              </button>
            </div>
            
          </div>
          <div className="gap-7.5">
  <div className="flex items-center justify-center gap-3.5">
    <span>
       
    {isEditing ? (
        <input
        className="transititext-primary transition duration-150 ease-in-out hover:bg-meta-6-600 focus:bg-meta-6-600 active:bg-meta-6-700 dark:bg-meta-6-400 dark:hover:text-primary-500 dark:focus:text-primary-500 dark:active:text-primary-600"
          type="text"
          defaultValue={coach.Fullname}
          onChange={handleChange}
          onBlur={handleBlur}
          autoFocus
        />
      ) : (
        <div onDoubleClick={handleDoubleClick}>
          <h3 className="mb-1.5 text-2xl font-semibold text-black dark:text-white">
          <a
    className="transititext-primary transition duration-150 ease-in-out hover:bg-meta-6-600 focus:bg-meta-6-600 active:bg-meta-6-700 dark:bg-meta-6-400 dark:hover:text-primary-500 dark:focus:text-primary-500 dark:active:text-primary-600"
    data-te-toggle="tooltip"
    title="Double click for modification"
    >
            {value || coach.Fullname}
            </a>
          </h3>
        </div>

      )}       

    </span>
    <button onClick={handleDoubleClick}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6 h-6"
      >
        <path
          fillRule="evenodd"
          d="M20.599 1.5c-.376 0-.743.111-1.055.32l-5.08 3.385a18.747 18.747 0 0 0-3.471 2.987 10.04 10.04 0 0 1 4.815 4.815 18.748 18.748 0 0 0 2.987-3.472l3.386-5.079A1.902 1.902 0 0 0 20.599 1.5Zm-8.3 14.025a18.76 18.76 0 0 0 1.896-1.207 8.026 8.026 0 0 0-4.513-4.513A18.75 18.75 0 0 0 8.475 11.7l-.278.5a5.26 5.26 0 0 1 3.601 3.602l.502-.278ZM6.75 13.5A3.75 3.75 0 0 0 3 17.25a1.5 1.5 0 0 1-1.601 1.497.75.75 0 0 0-.7 1.123 5.25 5.25 0 0 0 9.8-2.62 3.75 3.75 0 0 0-3.75-3.75Z"
          clipRule="evenodd"
        />
        <defs>
          <clipPath id="clip0_30_982">
            <rect
              width="22"
              height="22"
              fill="white"
              transform="translate(0.666138)"
            />
          </clipPath>
        </defs>
      </svg>
    </button>
  </div>
</div>

     <div className="mt-4">
    <div className="items-center">
  <h4 className="font-semibold text-black dark:text-white ml-2">Email</h4>
</div>

<div className="">
  <div className="flex items-center justify-center gap-3.5">
    <span>
      {isEditingemail ? (
        <input
          size={30}
          type="text"
          defaultValue={coach.compte.email}
          onChange={(e:any) => {
            setemail(e.target.value);
            console.log(e.target.value);
          }}
          onBlur={handleBluremail}
          autoFocus
        />
      ) : (
        <div onDoubleClick={handleDoubleClickemail}>
          <a data-te-toggle="tooltip" title="Double click for modification">
            {email || coach.compte.email}
          </a>
        </div>
      )}
    </span>
    <button onClick={handleDoubleClickemail}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6 h-6"
      >
        <path
          fillRule="evenodd"
          d="M20.599 1.5c-.376 0-.743.111-1.055.32l-5.08 3.385a18.747 18.747 0 0 0-3.471 2.987 10.04 10.04 0 0 1 4.815 4.815 18.748 18.748 0 0 0 2.987-3.472l3.386-5.079A1.902 1.902 0 0 0 20.599 1.5Zm-8.3 14.025a18.76 18.76 0 0 0 1.896-1.207 8.026 8.026 0 0 0-4.513-4.513A18.75 18.75 0 0 0 8.475 11.7l-.278.5a5.26 5.26 0 0 1 3.601 3.602l.502-.278ZM6.75 13.5A3.75 3.75 0 0 0 3 17.25a1.5 1.5 0 0 1-1.601 1.497.75.75 0 0 0-.7 1.123 5.25 5.25 0 0 0 9.8-2.62 3.75 3.75 0 0 0-3.75-3.75Z"
          clipRule="evenodd"
        />
        <defs>
          <clipPath id="clip0_30_982">
            <rect
              width="22"
              height="22"
              fill="white"
              transform="translate(0.666138)"
            />
          </clipPath>
        </defs>
      </svg>
    </button>
  </div>
</div>
<div className=" items-center">
    <h4 className="font-semibold text-black dark:text-white ml-2">Phone</h4>
  </div>
  <div className="flex items-center justify-center gap-3.5">
        <span>
          {isEditingphone ? (
            <input
              type="text"
              defaultValue={coach.phone}
              onChange={(e:any)=> setphone(e.target.value)}
              onBlur={handleBlurphone}
              autoFocus
            />
          ) : (
            <div onDoubleClick={handleDoubleClickphone}>
              <a
                data-te-toggle="tooltip"
                title="Double click for modification"
              >
                {phone || coach.phone}
              </a>
            </div>
          )}
        </span>
        <button onClick={handleDoubleClickphone}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-6 h-6"
          >
            <path
              fillRule="evenodd"
              d="M20.599 1.5c-.376 0-.743.111-1.055.32l-5.08 3.385a18.747 18.747 0 0 0-3.471 2.987 10.04 10.04 0 0 1 4.815 4.815 18.748 18.748 0 0 0 2.987-3.472l3.386-5.079A1.902 1.902 0 0 0 20.599 1.5Zm-8.3 14.025a18.76 18.76 0 0 0 1.896-1.207 8.026 8.026 0 0 0-4.513-4.513A18.75 18.75 0 0 0 8.475 11.7l-.278.5a5.26 5.26 0 0 1 3.601 3.602l.502-.278ZM6.75 13.5A3.75 3.75 0 0 0 3 17.25a1.5 1.5 0 0 1-1.601 1.497.75.75 0 0 0-.7 1.123 5.25 5.25 0 0 0 9.8-2.62 3.75 3.75 0 0 0-3.75-3.75Z"
              clipRule="evenodd"
            />
            <defs>
              <clipPath id="clip0_30_982">
                <rect
                  width="22"
                  height="22"
                  fill="white"
                  transform="translate(0.666138)"
                />
              </clipPath>
            </defs>
          </svg>
        </button>
      </div>
            <div className="mx-auto mt-4.5 mb-5.5 grid max-w-94 grid-cols-3 rounded-md border border-stroke py-2.5 shadow-1 dark:border-strokedark dark:bg-[#37404F]">
              <div className="flex flex-col items-center justify-center gap-1 border-r border-stroke px-4 dark:border-strokedark xsm:flex-row">
                <span className="font-semibold text-black dark:text-white">

                {isEditingex ? (
        <input
          type="text"
          size={2}
          defaultValue={coach.experience}
          onChange={(e:any)=> {
          
            setexperience(e.target.value)
          console.log(e.target.value)} }
          onBlur={handleBlurex}
          autoFocus
        />
      ) : (
      
        <div onDoubleClick={handleDoubleClickex}>
          <a
    data-te-toggle="tooltip"
    title="Double click for modification"
    >
            {experience || coach.experience}
            </a>
        </div>

      )}
</span>
                <span className="text-sm">Experience</span>
                
              </div>
              <div className="flex flex-col items-center justify-center gap-1 border-r border-stroke px-4 dark:border-strokedark xsm:flex-row">
                <span className="font-semibold text-black dark:text-white">
                  129K
                </span>
                <span className="text-sm">Followers</span>
              </div>
              <div className="flex flex-col items-center justify-center gap-1 px-2 xsm:flex-row">
  <span className="font-semibold text-black dark:text-white text-xs">
  </span>
  <span className="text-sm">{coach.Sexe}</span>
</div> </div>
<h4 className="font-semibold text-black dark:text-white ml-2">Cours</h4>

<div className="flex items-center justify-center gap-3.5">
        <span>
        {isEditingcour ? (
       
       <div className=" flex flex-col items-center justify-center gap-1 px-2 xsm:flex-row">
           
       <div className=" bg-transparent dark:bg-form-input justify-items-center">
       <Select  onBlur={handleBlurcour} options={Hotels} onChange={setHandle}  isMulti  defaultValue={selectedOptions}
/>

  </div>
 </div>
     ) : (
              <div onDoubleClick={handleDoubleClickcour}>
                <a
          data-te-toggle="tooltip"
          title="Double click for modification"
          > 
          {ch}
                  </a>
              </div>
            )}
       
        </span>
        <button onClick={handleDoubleClickcour}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-6 h-6"
          >
            <path
              fillRule="evenodd"
              d="M20.599 1.5c-.376 0-.743.111-1.055.32l-5.08 3.385a18.747 18.747 0 0 0-3.471 2.987 10.04 10.04 0 0 1 4.815 4.815 18.748 18.748 0 0 0 2.987-3.472l3.386-5.079A1.902 1.902 0 0 0 20.599 1.5Zm-8.3 14.025a18.76 18.76 0 0 0 1.896-1.207 8.026 8.026 0 0 0-4.513-4.513A18.75 18.75 0 0 0 8.475 11.7l-.278.5a5.26 5.26 0 0 1 3.601 3.602l.502-.278ZM6.75 13.5A3.75 3.75 0 0 0 3 17.25a1.5 1.5 0 0 1-1.601 1.497.75.75 0 0 0-.7 1.123 5.25 5.25 0 0 0 9.8-2.62 3.75 3.75 0 0 0-3.75-3.75Z"
              clipRule="evenodd"
            />
            <defs>
              <clipPath id="clip0_30_982">
                <rect
                  width="22"
                  height="22"
                  fill="white"
                  transform="translate(0.666138)"
                />
              </clipPath>
            </defs>
          </svg>
        </button>
      </div>
            <div className="mx-auto max-w-180 flex-col">
  <div className=" items-center">
    <h4 className="font-semibold text-black dark:text-white ml-2">About Me</h4>
  </div>
            </div>
            <div className="flex items-center justify-center gap-3.5">
        {isEditingbio ? (
<textarea id="message" rows={4} className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" 
defaultValue={coach.description}
onBlur={handleBlurbio}
onChange={(e:any)=> setValuebio(e.target.value) }
>
</textarea>
      ) : (
        <div onDoubleClick={handleDoubleClickbio}>
          <a
    data-te-toggle="tooltip"
    title="Double click for modification"
    >
            {valuebio || coach.description}
            </a>
        </div>
      )}
        <button onClick={handleDoubleClickbio}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-6 h-6"
          >
            <path
              fillRule="evenodd"
              d="M20.599 1.5c-.376 0-.743.111-1.055.32l-5.08 3.385a18.747 18.747 0 0 0-3.471 2.987 10.04 10.04 0 0 1 4.815 4.815 18.748 18.748 0 0 0 2.987-3.472l3.386-5.079A1.902 1.902 0 0 0 20.599 1.5Zm-8.3 14.025a18.76 18.76 0 0 0 1.896-1.207 8.026 8.026 0 0 0-4.513-4.513A18.75 18.75 0 0 0 8.475 11.7l-.278.5a5.26 5.26 0 0 1 3.601 3.602l.502-.278ZM6.75 13.5A3.75 3.75 0 0 0 3 17.25a1.5 1.5 0 0 1-1.601 1.497.75.75 0 0 0-.7 1.123 5.25 5.25 0 0 0 9.8-2.62 3.75 3.75 0 0 0-3.75-3.75Z"
              clipRule="evenodd"
            />
            <defs>
              <clipPath id="clip0_30_982">
                <rect
                  width="22"
                  height="22"
                  fill="white"
                  transform="translate(0.666138)"
                />
              </clipPath>
            </defs>
          </svg>
        </button>
      </div>
            <div className="">
              <h4 className="mb-3.5 font-medium text-black dark:text-white">
                Follow me on
              </h4>
              <div className="flex items-center justify-center gap-3.5">
                <a
                  href="#"
                  className="hover:text-primary"
                  aria-label="social-icon"
                >
                  <svg
                    className="fill-current"
                    width="22"
                    height="22"
                    viewBox="0 0 22 22"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_30_966)">
                      <path
                        d="M12.8333 12.375H15.125L16.0416 8.70838H12.8333V6.87504C12.8333 5.93088 12.8333 5.04171 14.6666 5.04171H16.0416V1.96171C15.7428 1.92229 14.6144 1.83337 13.4227 1.83337C10.934 1.83337 9.16663 3.35229 9.16663 6.14171V8.70838H6.41663V12.375H9.16663V20.1667H12.8333V12.375Z"
                        fill=""
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_30_966">
                        <rect width="22" height="22" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </a>
                <a
                  href="#"
                  className="hover:text-primary"
                  aria-label="social-icon"
                >
                  <svg
                    className="fill-current"
                    width="23"
                    height="22"
                    viewBox="0 0 23 22"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_30_970)">
                      <path
                        d="M20.9813 5.18472C20.2815 5.49427 19.5393 5.69757 18.7795 5.78789C19.5804 5.30887 20.1798 4.55498 20.4661 3.66672C19.7145 4.11405 18.8904 4.42755 18.0315 4.59714C17.4545 3.97984 16.6898 3.57044 15.8562 3.43259C15.0225 3.29474 14.1667 3.43617 13.4218 3.83489C12.6768 4.2336 12.0845 4.86726 11.7368 5.63736C11.3891 6.40746 11.3056 7.27085 11.4993 8.0933C9.97497 8.0169 8.48376 7.62078 7.12247 6.93066C5.76118 6.24054 4.56024 5.27185 3.59762 4.08747C3.25689 4.67272 3.07783 5.33801 3.07879 6.01522C3.07879 7.34439 3.75529 8.51864 4.78379 9.20614C4.17513 9.18697 3.57987 9.0226 3.04762 8.72672V8.77439C3.04781 9.65961 3.35413 10.5175 3.91465 11.2027C4.47517 11.8878 5.2554 12.3581 6.12304 12.5336C5.55802 12.6868 4.96557 12.7093 4.39054 12.5996C4.63517 13.3616 5.11196 14.028 5.75417 14.5055C6.39637 14.983 7.17182 15.2477 7.97196 15.2626C7.17673 15.8871 6.2662 16.3488 5.29243 16.6212C4.31866 16.8936 3.30074 16.9714 2.29688 16.8502C4.04926 17.9772 6.08921 18.5755 8.17271 18.5735C15.2246 18.5735 19.081 12.7316 19.081 7.66522C19.081 7.50022 19.0765 7.33339 19.0691 7.17022C19.8197 6.62771 20.4676 5.95566 20.9822 5.18564L20.9813 5.18472Z"
                        fill=""
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_30_970">
                        <rect
                          width="22"
                          height="22"
                          fill="white"
                          transform="translate(0.666138)"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                </a>
                <a
                  href="#"
                  className="hover:text-primary"
                  aria-label="social-icon"
                >
                  <svg
                    className="fill-current"
                    width="23"
                    height="22"
                    viewBox="0 0 23 22"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_30_974)">
                      <path
                        d="M6.69548 4.58327C6.69523 5.0695 6.50185 5.53572 6.15786 5.87937C5.81387 6.22301 5.34746 6.41593 4.86123 6.41569C4.375 6.41545 3.90878 6.22206 3.56513 5.87807C3.22149 5.53408 3.02857 5.06767 3.02881 4.58144C3.02905 4.09521 3.22244 3.62899 3.56643 3.28535C3.91042 2.9417 4.37683 2.74878 4.86306 2.74902C5.34929 2.74927 5.81551 2.94265 6.15915 3.28664C6.5028 3.63063 6.69572 4.09704 6.69548 4.58327ZM6.75048 7.77327H3.08381V19.2499H6.75048V7.77327ZM12.5438 7.77327H8.89548V19.2499H12.5071V13.2274C12.5071 9.87244 16.8796 9.56077 16.8796 13.2274V19.2499H20.5005V11.9808C20.5005 6.32494 14.0288 6.53577 12.5071 9.31327L12.5438 7.77327Z"
                        fill=""
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_30_974">
                        <rect
                          width="22"
                          height="22"
                          fill="white"
                          transform="translate(0.333862)"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                </a>
                <a
                  href="#"
                  className="hover:text-primary"
                  aria-label="social-icon"
                >
                  <svg
                    className="fill-current"
                    width="22"
                    height="22"
                    viewBox="0 0 22 22"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_30_978)">
                      <path
                        d="M18.3233 10.6077C18.2481 9.1648 17.7463 7.77668 16.8814 6.61929C16.6178 6.90312 16.3361 7.16951 16.038 7.41679C15.1222 8.17748 14.0988 8.79838 13.0011 9.25929C13.1542 9.58013 13.2945 9.89088 13.4182 10.1842V10.187C13.4531 10.2689 13.4867 10.3514 13.519 10.4345C14.9069 10.2786 16.3699 10.3355 17.788 10.527C17.9768 10.5527 18.1546 10.5802 18.3233 10.6077ZM9.72038 3.77854C10.6137 5.03728 11.4375 6.34396 12.188 7.69271C13.3091 7.25088 14.2359 6.69354 14.982 6.07296C15.2411 5.8595 15.4849 5.62824 15.7117 5.38088C14.3926 4.27145 12.7237 3.66426 11 3.66671C10.5711 3.66641 10.1429 3.70353 9.72038 3.77762V3.77854ZM3.89862 9.16396C4.52308 9.1482 5.1468 9.11059 5.76863 9.05121C7.27163 8.91677 8.7618 8.66484 10.2255 8.29771C9.46051 6.96874 8.63463 5.67578 7.75046 4.42296C6.80603 4.89082 5.97328 5.55633 5.30868 6.37435C4.64409 7.19236 4.16319 8.14374 3.89862 9.16396ZM5.30113 15.6155C5.65679 15.0957 6.12429 14.5109 6.74488 13.8747C8.07771 12.5089 9.65071 11.4455 11.4712 10.8589L11.528 10.8424C11.3768 10.5087 11.2347 10.2108 11.0917 9.93029C9.40871 10.4207 7.63588 10.7269 5.86946 10.8855C5.00779 10.9634 4.23504 10.9973 3.66671 11.0028C3.66509 12.6827 4.24264 14.3117 5.30204 15.6155H5.30113ZM13.7546 17.7971C13.4011 16.0144 12.9008 14.2641 12.2586 12.5639C10.4235 13.2303 8.96138 14.2047 7.83113 15.367C7.375 15.8276 6.97021 16.3362 6.62388 16.8841C7.88778 17.8272 9.42308 18.3356 11 18.3334C11.9441 18.3347 12.8795 18.1533 13.7546 17.799V17.7971ZM15.4715 16.8117C16.9027 15.7115 17.8777 14.1219 18.2096 12.3475C17.898 12.2696 17.5029 12.1917 17.0684 12.1312C16.1023 11.9921 15.1221 11.9819 14.1534 12.101C14.6988 13.6399 15.1392 15.2141 15.4715 16.8126V16.8117ZM11 20.1667C5.93729 20.1667 1.83337 16.0628 1.83337 11C1.83337 5.93729 5.93729 1.83337 11 1.83337C16.0628 1.83337 20.1667 5.93729 20.1667 11C20.1667 16.0628 16.0628 20.1667 11 20.1667Z"
                        fill=""
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_30_978">
                        <rect width="22" height="22" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </a>
                <a
                  href="#"
                  className="hover:text-primary"
                  aria-label="social-icon"
                >
                  <svg
                    className="fill-current"
                    width="23"
                    height="22"
                    viewBox="0 0 23 22"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_30_982)">
                      <path
                        d="M11.6662 1.83337C6.6016 1.83337 2.49951 5.93546 2.49951 11C2.49847 12.9244 3.10343 14.8002 4.22854 16.3613C5.35366 17.9225 6.94181 19.0897 8.76768 19.6974C9.22602 19.7771 9.39743 19.5021 9.39743 19.261C9.39743 19.0438 9.38552 18.3224 9.38552 17.5542C7.08285 17.9786 6.48701 16.9932 6.30368 16.4771C6.2001 16.2131 5.75368 15.4 5.3641 15.1819C5.04326 15.0105 4.58493 14.586 5.35218 14.575C6.07451 14.5631 6.58968 15.2396 6.76201 15.5146C7.58701 16.9006 8.90518 16.511 9.43135 16.2709C9.51202 15.675 9.75218 15.2745 10.0162 15.0453C7.9766 14.8161 5.84535 14.025 5.84535 10.5188C5.84535 9.52146 6.2001 8.69737 6.78493 8.05479C6.69326 7.82562 6.37243 6.88604 6.8766 5.62562C6.8766 5.62562 7.64385 5.38546 9.39743 6.56612C10.1437 6.35901 10.9147 6.25477 11.6891 6.25629C12.4683 6.25629 13.2474 6.35896 13.9808 6.56521C15.7334 5.37354 16.5016 5.62654 16.5016 5.62654C17.0058 6.88696 16.6849 7.82654 16.5933 8.05571C17.1772 8.69737 17.5329 9.51046 17.5329 10.5188C17.5329 14.037 15.3906 14.8161 13.351 15.0453C13.6829 15.3313 13.9698 15.8813 13.9698 16.7411C13.9698 17.9667 13.9579 18.9521 13.9579 19.262C13.9579 19.5021 14.1302 19.7881 14.5885 19.6965C16.4081 19.0821 17.9893 17.9126 19.1094 16.3526C20.2296 14.7926 20.8323 12.9206 20.8329 11C20.8329 5.93546 16.7308 1.83337 11.6662 1.83337Z"
                        fill=""
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_30_982">
                        <rect
                          width="22"
                          height="22"
                          fill="white"
                          transform="translate(0.666138)"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center space-x-4 ">
        <div className="">
  <button  className="relative inline-flex items-center justify-center p-4 px-6 py-3 overflow-hidden font-medium text-white transition duration-300 ease-out border-2 border-purple-500 rounded-full shadow-md group hover:bg-meta-6">
  <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-purple-500 group-hover:translate-x-0 ease">
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
    </svg>
  </span>
  <span className="absolute flex items-center justify-center w-full h-full bg-black transition-all duration-300 transform group-hover:translate-x-full ease">   Annuler  </span>
  <span className="relative invisible">     Annuler 
  </span>
</button>
  <button   onClick={uploadcoach} className="relative inline-flex items-center justify-center p-4 px-6 py-3 overflow-hidden font-medium text-white transition duration-300 ease-out border-2 border-purple-500 rounded-full shadow-md group hover:bg-meta-6">
  <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-purple-500 group-hover:translate-x-0 ease">
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
    </svg>
  </span>
  <span className="absolute flex items-center justify-center w-full h-full bg-black transition-all duration-300 transform group-hover:translate-x-full ease">   Update  </span>
  <span className="relative invisible">   Update  </span>
</button>
</div>
    </div>
    </div>

    <>
    <Dialog size="xxl" open={open} handler={handleOpen}>
<DialogHeader className="justify-between">
  <div className="flex items-center gap-3">
    <Avatar
      size="sm"
      variant="circular"
      alt="tania andrew"
      src={`http://localhost:2000/images/coach/${coach.img}`}
    />
    <div className="-mt-px flex flex-col">
      <Typography
        variant="small"
        color="blue-gray"
        className="font-medium"
      >
        {coach.Fullname}
      </Typography>
      <Typography
        variant="small"
        color="gray"
        className="text-xs font-normal"
      >
        {coach.compte.email}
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
 {file ? (
  <div className="object-cover object-center flex justify-center items-center">

    <img
        src={URL.createObjectURL(file)}
        className="object-cover object-center"
        alt="Uploaded File"
        width={460}
        height={100}
    />
      </div>

) : (
    <div className="object-cover object-center flex justify-center items-center">
        <img
            src={`http://localhost:2000/images/coach/${coach.img}`}
            alt="Coach Image"
            width={460}
            height={100}
        />
    </div>
)}

</DialogBody>
<DialogFooter className="justify-between">
  <div className="flex items-center gap-16">
    <div>
    <Button
    size="sm"
    variant="outlined"
    color="blue-gray"
    className="mr-5 flex items-center"
    onClick={()=>setOpen(false)}
  >
    Annuler
  </Button>
    </div>
  </div>
  <Button
  onClick={()=>
    
    {uploadphoto()
      setOpen(false)}}
    size="sm"
    variant="outlined"
    color="blue-gray"
    className="mr-5 flex items-center"
  >
    Save
  </Button>
</DialogFooter>
</Dialog>
    </>
    </>
  );
  
};
export default Profile;
