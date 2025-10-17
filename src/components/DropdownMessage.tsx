import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { io, Socket } from 'socket.io-client';

interface Notification {
  reclamations
   : {  adherent: {
    Fullname: string;
    img: string;
  };
  title: string;
  _id: string;} , 
  absence
   : {  coach: {
    Fullname: string;
    img: string;
  };
  descriptions: string;
  _id: string;} , 
  role : ""
}

const DropdownMessage = () => {
  const navigate = useNavigate();
  const accessToken = localStorage.getItem('accessToken');
  const config = {
    headers: {
      'Authorization': accessToken,
    }
  };
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const trigger = useRef<any>(null);
  const dropdown = useRef<any>(null);
  useEffect(() => {
    const clickHandler = ({ target }: MouseEvent) => {
      if (!dropdown.current) return;
      if (
        !dropdownOpen ||
        dropdown.current.contains(target) ||
        trigger.current.contains(target)
      )
        return;
      setDropdownOpen(false);
    };
    document.addEventListener('click', clickHandler);
    return () => document.removeEventListener('click', clickHandler);
  });
  useEffect(() => {
    const keyHandler = ({ keyCode }: KeyboardEvent) => {
      if (!dropdownOpen || keyCode !== 27) return;
      setDropdownOpen(false);
    };
    document.addEventListener('keydown', keyHandler);
    return () => document.removeEventListener('keydown', keyHandler);
  });

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const getAllnofifications = async () => {
    try {
      await axios.get(process.env.API_URL+"/notifications/getall" , config).then((response:any) => {
        console.log(response?.data)
        setNotifications(response?.data)

      });
    } catch (error:any) {
      if (error.response.data.msg === "Invalid Authentication"){
        localStorage.removeItem('accessToken');
        navigate("/")
      }
      else
      {
        console.log(error)
      }           }
  };
useEffect(()=> {
  getAllnofifications()
} , [])
const [socket, setSocket] = useState<Socket | undefined>(undefined);
const [reclamations, setReclamations] = useState({
  adherent: {
    Fullname: "", 
    email: "", 
    img: "",
    __v: 0, 
    _id: ""
  },
  title: "", 
  text: "", 
  _id: ""
});

useEffect(() => {
  const newSocket = io("http://localhost:2000"); 
  console.log(newSocket)
  setSocket(newSocket);
  return () => {
    newSocket.disconnect(); 
  };
}, []);
const [showToast, setShowToast] = useState(false);

const [isopen , setisopen ] = useState<boolean>()


const [absence , setabsence ] = useState({
  coach: {
    Fullname: "", 
    img: "",
  },
  discriptions: "", 
})
useEffect(() => {
  if (socket) {
    socket.on('newAbsence', (newAbsence: any) => {
      console.log(newAbsence)
      setabsence(newAbsence);
      setisopen(true)
      const reclamation = ( 
        <button onClick={()=> {
          console.log(reclamations)
        }}> 
        <div className="flex items-start">
          <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-100 text-cyan-500 dark:bg-cyan-900 dark:text-cyan-300">
          <img
              className="h-7 w-10 rounded-full object-cover object-center"
              src={`http://localhost:2000/images/coach/${newAbsence.coach.img}`}
              alt="Default img"
            />            </div>
          <div className="ml-3 text-sm font-normal">
            <span className="mb-1 text-sm font-semibold text-gray-900 dark:text-white">{newAbsence.coach.Fullname} A faire une Absence</span>
            <div className="mb-2 text-sm font-normal">{newAbsence.discriptions}</div>
            <div className="flex gap-2">
              <div className="w-auto">
                {/* <Button color="light" size="xs">
                  Not now
                </Button> */}
              </div>
            </div>
          </div>
        </div>
        </button>)
      toast(reclamation)  
      setShowToast(true)
    });
    return () => {
      socket.off('newReclamation');
    };
  }
}, [socket , reclamations ]);
useEffect(() => {
  if (socket) {
    socket.on('newReclamation', (newReclamation: any) => {
      console.log(newReclamation)
      setReclamations(newReclamation);
      setisopen(true)
      const reclamation = ( 
        <button onClick={()=> {
          console.log(reclamations)
        }}> 
        <div className="flex items-start">
          <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-100 text-cyan-500 dark:bg-cyan-900 dark:text-cyan-300">
          <img
              className="h-7 w-10 rounded-full object-cover object-center"
              src={`http://localhost:2000/images/Adherent/${newReclamation.adherent.img}`}
              alt="Default img"
            />            </div>
          <div className="ml-3 text-sm font-normal">
            <span className="mb-1 text-sm font-semibold text-gray-900 dark:text-white">{newReclamation.adherent.Fullname} A faire une Reclamation</span>
            <div className="mb-2 text-sm font-normal">{newReclamation.title}</div>
            <div className="flex gap-2">
              <div className="w-auto">
                {/* <Button color="light" size="xs">
                  Not now
                </Button> */}
              </div>
            </div>
          </div>
        </div>
        </button>)
      toast(reclamation)  
      setShowToast(true)
    });
    return () => {
      socket.off('newReclamation');
    };
  }
}, [socket , reclamations ]);

  return (
    <li className="relative" x-data="{ dropdownOpen: false, notifying: true }">
       <Link
        ref={trigger}
        onClick={() => {
          setisopen(false)
          setDropdownOpen(!dropdownOpen)}}
        to="#"
        className="relative flex h-8.5 w-8.5 items-center justify-center rounded-full border-[0.5px] border-stroke bg-gray hover:text-primary dark:border-strokedark dark:bg-meta-4 dark:text-white"
      >
        {isopen && (
        <span className="absolute -top-0.5 right-0 z-1 h-2 w-2 rounded-full bg-meta-1">
        <span className="absolute -z-1 inline-flex h-full w-full animate-ping rounded-full bg-meta-1 opacity-75"></span>
      </span>
        )}
        <svg
          className="fill-current duration-300 ease-in-out"
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16.1999 14.9343L15.6374 14.0624C15.5249 13.8937 15.4687 13.7249 15.4687 13.528V7.67803C15.4687 6.01865 14.7655 4.47178 13.4718 3.31865C12.4312 2.39053 11.0812 1.7999 9.64678 1.6874V1.1249C9.64678 0.787402 9.36553 0.478027 8.9999 0.478027C8.6624 0.478027 8.35303 0.759277 8.35303 1.1249V1.65928C8.29678 1.65928 8.24053 1.65928 8.18428 1.6874C4.92178 2.05303 2.4749 4.66865 2.4749 7.79053V13.528C2.44678 13.8093 2.39053 13.9499 2.33428 14.0343L1.7999 14.9343C1.63115 15.2155 1.63115 15.553 1.7999 15.8343C1.96865 16.0874 2.2499 16.2562 2.55928 16.2562H8.38115V16.8749C8.38115 17.2124 8.6624 17.5218 9.02803 17.5218C9.36553 17.5218 9.6749 17.2405 9.6749 16.8749V16.2562H15.4687C15.778 16.2562 16.0593 16.0874 16.228 15.8343C16.3968 15.553 16.3968 15.2155 16.1999 14.9343ZM3.23428 14.9905L3.43115 14.653C3.5999 14.3718 3.68428 14.0343 3.74053 13.6405V7.79053C3.74053 5.31553 5.70928 3.23428 8.3249 2.95303C9.92803 2.78428 11.503 3.2624 12.6562 4.2749C13.6687 5.1749 14.2312 6.38428 14.2312 7.67803V13.528C14.2312 13.9499 14.3437 14.3437 14.5968 14.7374L14.7655 14.9905H3.23428Z"
            fill=""
          />
        </svg>
      </Link>

      {/* <!-- Dropdown Start --> */}
      <div
        ref={dropdown}
        onFocus={() => setDropdownOpen(true)}
        onBlur={() => setDropdownOpen(false)}
        className={`absolute -right-16 mt-2.5 flex h-90 w-75 flex-col rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark sm:right-0 sm:w-80 ${
          dropdownOpen === true ? 'block' : 'hidden'
        }`}
      >
        <div className="px-4.5 py-3">
          <h5 className="text-sm font-medium text-bodydark2">Notification</h5>
        </div>

        <ul className="flex h-auto flex-col overflow-y-auto">
  {notifications.map((item: any, index: number) => (
    <li key={index}>
      {item.role === "reclamations" ? (
        <Link
          className="flex gap-4.5 border-t border-stroke px-4.5 py-3 hover:bg-gray-2 dark:border-strokedark dark:hover:bg-meta-4"
          to="/notifications">
          <div className="h-12.5 w-12.5 rounded-full">
            <img src={`http://localhost:2000/images/Adherent/${item.reclamations.adherent.img}`} alt="User" />
          </div>
          <div>
            <h6 className="text-sm font-medium text-black dark:text-white">
              {item.reclamations.adherent.Fullname} A faire une Reclamation
            </h6>
            <p className="text-sm">{item.reclamations.title}</p>
            <p className="text-xs">2min ago</p>
          </div>
        </Link>
      ) : (
        <Link
          className="flex gap-4.5 border-t border-stroke px-4.5 py-3 hover:bg-gray-2 dark:border-strokedark dark:hover:bg-meta-4"
          to="/notifications">
          <div className="h-12.5 w-12.5 rounded-full">
            <img src={`http://localhost:2000/images/coach/${item.absence.coach.img}`} alt="User" />
          </div>
          <div>
            <h6 className="text-sm font-medium text-black dark:text-white">
              {item.absence.coach.Fullname} A faire une absence
            </h6>
            <p className="text-sm">{item.absence.discriptions}</p>
            <p className="text-xs">2min ago</p>
          </div>
        </Link>
      )}
    </li>
  ))}
</ul>

      </div>
      {/* <!-- Dropdown End --> */}
    </li>
  );
};

export default DropdownMessage;
