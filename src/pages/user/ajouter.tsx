import Breadcrumb from '../../components/Breadcrumb';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Select from "react-select";
import toast from 'react-hot-toast';
import userThree from '../../images/user/user-03.png';
import { useNavigate } from "react-router-dom";

const Settings = () => {
  const navigate = useNavigate();

  const accessToken = localStorage.getItem('accessToken');
  const config = {
    headers: {
      'Authorization': accessToken,
    }
  }
  const [coachprive , setcoachprive ] = useState(false)
  const [allcoachprive, setallcoachorive] = useState([]);
  const [ifcoachpriver , setidcoachpriver] = useState()

  const allcoach = async () => {
      try {
        await axios.get("http://localhost:2000/coach/getall",config).then((response) => {
          console.log(response)
          setallcoachorive(response?.data);
        });

      } catch (error) {
        console.log(error);
      }
    };
  const [cour, setcour] = useState([]);

  const getAllTypesab = async () => {
    try {
      await axios.get(process.env.API_URL+"/cours/getall" , config).then((response) => {
        setcour(response?.data);
      });
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getAllTypesab();
    allcoach() ; 
  },[]);
  const Hotels = cour.map((item: any, index: number) => ({
    value: item._id,
    label: item.Fullname
  }));
  const [selectedOptions, setSelectedOptions] = useState<any[]>([]); 

  const setHandle = (e: any) => {
    setSelectedOptions(Array.isArray(e) ? e.map((hotel: any) => hotel.value) : []);
    console.log(Array.isArray(e) ? e.map((hotel: any) => hotel.value) : []);
  };

  const [fullname , setfullname] = useState()
  const [phone , setphone] = useState<string>("")
  const [password , setpassword] = useState<string>()
  const [passwordrep , setpasswordrep] = useState()
  const [email , setemail] = useState<string>()
  const [period1 , setperiod] = useState()
  const [monton , setmonton ] = useState() 
  const [datedeb , setdatedeb ] = useState() 
  const [datepay , setdatepay ] = useState() 
  const [prix, setprix] = useState<Number>();
  const [rest , setrest] = useState<Number>()
  const [bio , setbio ] = useState("")
  const [sexe , setsexe ] = useState<string>("Famme")

  const ajouter = async () => {
    try {
      if (fullname === undefined || !/^[A-Za-z\s]+$/.test(fullname)) {
        toast.error(
          <b>
            Fullname Invalide
          </b>)
          return ; 
      }
      if (!phone || !/^[0-9\s]+$/.test(phone) || phone.length !== 8) {
        toast.error(
          <b>
            Phone Invalide
          </b>)
          return; 
      }
      if (email === undefined || !email.includes("@")   || !email.includes(".")||  !/^[a-zA-Z0-9]+@[a-zA-Z0-9]+\.[A-Za-z]+$/.test(email)) {
        toast.error(
          <b>
            Email Invalide
          </b>)
          return;
      }
      if ( !password  ||  password.length !== 8 )
       {
        toast.error(
          <b>
            Password Invalid
          </b>)
          return ; 
      }
  
      if (password !== passwordrep) {
        toast.error(
          <b>
Le mot de passe ne correspond pas          </b>)
          return ; 
      }
      if (!sexe || (sexe !== "Famme" && sexe !== "Homme")) {
        toast.error(
          <b>
            Sexe Invalid
          </b>)
          return ; 
      }
      if (selectedOptions === undefined) {
        toast.error(
          <b>
            Cour Invalide
          </b>)
          return ; 
      }
      if (datedeb === undefined) {
        toast.error(
          <b>
            date debut  Invalide
          </b>)
          return ; 
  
      }
      if (Datefin === undefined) {
        toast.error(
          <b>
            date fin  Invalide
          </b>)
          return ; 
      }

      if (ifcoachpriver === undefined  && coachprive==true ) {
        toast.error(
          <b>
            Select  Coach Prive Invalide
          </b>)
          return ; 
      }

      
      if (!monton) {
        toast.error(
          <b>
            montant Invalide
          </b>)
          return ; 
      }
      if ( !prix) {
        toast.error(
          <b>
            prix Invalide
          </b>)
          return ; 
      }
      if ( !rest) {
        toast.error(
          <b>
            rest Invalide
          </b>)
          return ; 
      }
      if (!bio ||  bio.length > 500) {
        toast.error(
          <b>
            bio Invalide
          </b>)
          return ; 
      }
      if (datepay === undefined) {
        toast.error(
          <b>
            data de payment  Invalide
          </b>)
          return ; 
      }
console.log(prix)
    console.log("selectedOptions",selectedOptions)
      const er = await axios.post("http://localhost:2000/adherent/addadherent/",{
        Fullname :  fullname , 
        telephone : phone  , 
        password : password , 
        email : email , 
        commentaire : bio  , 
        cour : selectedOptions.toString() , 
        date_debut : datedeb , 
        date_fin : Datefin , 
        date_paiement : datepay ,
        montant_paiement :  monton , 
        reste : rest  , 
        period : period1 , 
        coachpriver : ifcoachpriver , 
        prix : prix , 
        sexe
      } , config).then((response:any) => {
        if (response?.status === 205)
          {
            toast.error(
              <b>
                Adhérent Existe 
              </b>)
        
          }
          else 
        toast.success(
          <b>
            Adhérent ajouté avec succès! 
          </b>)
      });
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
  useEffect(() => {
    getAllTypes();
  }, []);


  const [type_abonnement, setType_abonnement] = useState([]);

  const [period, SetPeriode] = useState();



//   const upload = async () => {
//     try {
//     if(!changenameImg) {return ;}
//       const formadata = new FormData()
//     formadata.append("file",changenameImg)
     
//       await axios.post("http://localhost:2000/profil/profil",
//       formadata
//       ).then((response) => {
//         console.log("first",response?.data?.result)
//         setnameImg(response?.data?.result?.filename) ; 
// // console.log(nameImg)
//       });
//     } catch (error) {
//       console.log(error);
//     }
//   };


  const [type_Period, settype_Period] = useState([]);
  const getAllTypes = async () => {
    try {
      await axios.get("http://localhost:2000/abonnement/" , config).then((response) => {
        setType_abonnement(response?.data);
      });
    } catch (error) {
      console.log(error);
    }
  };

const [periodNumber , setperiodNumber ] = useState()
  const onchangePrix= async (e:any)=>{
    let value=e.target.value

    try {
      await axios.get("http://localhost:2000/abonnement/findPeriodeById/"+value , config).then((response) => {
        console.log(response?.data)

        SetPeriode(response?.data);
        setperiodNumber(response?.data.periode)
        setprix(response?.data.prix)
      });
    } catch (error) {
      console.log(error)
    }
  }
  const onchangeSelect= async (e:any)=>{
    let value=e.target.value
    try {
      await axios.get("http://localhost:2000/abonnement/periodeId/"+value , config).then((response) => {
        settype_Period(response?.data);
        console.log(response?.data)
      });

    } catch (error) {
      console.log(error)
    }
  }

const [Datefin , setdatafin ] = useState<string>()
  const handleChangeDateDebut = (e:any) => {
    setdatedeb(e.target.value)
    const newDateDebut = e.target.value; 
    if (newDateDebut && periodNumber) {
      const periode = parseInt(periodNumber
        , 10);
        console.log(periode)
      const startDate = new Date(newDateDebut);
      console.log(startDate.getFullYear())
      console.log("periofNumber", periode)
      console.log("get MOnth", startDate.getMonth()+1)
      console.log("getDate ",startDate.getDate())
      const endDate = new Date(startDate.getFullYear(), startDate.getMonth() + periode, startDate.getDate());
      console.log(endDate)
 const datefin= endDate.toISOString().split('T')[0];
 setdatafin(datefin)
    }
  };

  const onChangeInputReste = (e:any) => {
    setmonton(e.target.value)
console.log(e.target.value)
    const { value } = e.target;
    if (!isNaN(value)) {
      if (prix) {
        console.log(prix)
      const resteValue = prix.valueOf() - parseFloat(value);
      console.log(resteValue)
      setrest(resteValue)
      }
    }
  }
  return (
    <>
      <div className="mx-auto max-w-270">
        
        <Breadcrumb pageName="Ajouter" />

        <div className="grid grid-cols-5 gap-8">
          <div className="col-span-5 xl:col-span-3">
            <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
              <div className="border-b border-stroke py-4 px-7 dark:border-strokedark">
                <h3 className="font-medium text-black dark:text-white">
                Informations personnelles                </h3>
              </div>
              <div className="p-7">
                <form action="#">
                  <div className="mb-5.5 flex flex-col gap-5.5 sm:flex-row">
                    <div className="w-full sm:w-1/2">
                      <label
                        className="mb-3 block text-sm font-medium text-black dark:text-white"
                        htmlFor="fullName"
                      >
                        Nom et prénom
                      </label>
                      <div className="relative">
                        <span className="absolute left-4.5 top-4">
                          <svg
                            className="fill-current"
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <g opacity="0.8">
                              <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M3.72039 12.887C4.50179 12.1056 5.5616 11.6666 6.66667 11.6666H13.3333C14.4384 11.6666 15.4982 12.1056 16.2796 12.887C17.061 13.6684 17.5 14.7282 17.5 15.8333V17.5C17.5 17.9602 17.1269 18.3333 16.6667 18.3333C16.2064 18.3333 15.8333 17.9602 15.8333 17.5V15.8333C15.8333 15.1703 15.5699 14.5344 15.1011 14.0655C14.6323 13.5967 13.9964 13.3333 13.3333 13.3333H6.66667C6.00363 13.3333 5.36774 13.5967 4.8989 14.0655C4.43006 14.5344 4.16667 15.1703 4.16667 15.8333V17.5C4.16667 17.9602 3.79357 18.3333 3.33333 18.3333C2.8731 18.3333 2.5 17.9602 2.5 17.5V15.8333C2.5 14.7282 2.93899 13.6684 3.72039 12.887Z"
                                fill=""
                              />
                              <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M9.99967 3.33329C8.61896 3.33329 7.49967 4.45258 7.49967 5.83329C7.49967 7.214 8.61896 8.33329 9.99967 8.33329C11.3804 8.33329 12.4997 7.214 12.4997 5.83329C12.4997 4.45258 11.3804 3.33329 9.99967 3.33329ZM5.83301 5.83329C5.83301 3.53211 7.69849 1.66663 9.99967 1.66663C12.3009 1.66663 14.1663 3.53211 14.1663 5.83329C14.1663 8.13448 12.3009 9.99996 9.99967 9.99996C7.69849 9.99996 5.83301 8.13448 5.83301 5.83329Z"
                                fill=""
                              />
                            </g>
                          </svg>
                        </span>
                        <input
                          className="w-full rounded border border-stroke bg-gray py-3 pl-11.5 pr-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary"
                          type="text"
                          name="fullName"
                          id="fullName"
                          placeholder="Foulen ben Foulen"
                          onChange={(e:any)=>{
                            setfullname(e.target.value)
                            console.log(e.target.value)
                          }}
                        />
                      </div>
                    </div>

                    <div className="w-full sm:w-1/2">
                      <label
                        className="mb-3 block text-sm font-medium text-black dark:text-white"
                        htmlFor="phoneNumber"
                      >
                        Numéro de téléphone
                      </label>
                      <input
                        className="w-full rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary"
                        type="text"
                        name="phoneNumber"
                        id="phoneNumber"
                        placeholder="+216 22 222 222"
                        onChange={(e:any)=>{
                          setphone(e.target.value)
                          console.log(e.target.value)
                        }}
                      />
                    </div>
                  </div>
                  <div className="mb-5.5">
                    <label
                      className="mb-3 block text-sm font-medium text-black dark:text-white"
                      htmlFor="emailAddress"
                    >
                     Adresse e-mail
                    </label>
                    <div className="relative">
                      <span className="absolute left-4.5 top-4">
                        <svg
                          className="fill-current"
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <g opacity="0.8">
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M3.33301 4.16667C2.87658 4.16667 2.49967 4.54357 2.49967 5V15C2.49967 15.4564 2.87658 15.8333 3.33301 15.8333H16.6663C17.1228 15.8333 17.4997 15.4564 17.4997 15V5C17.4997 4.54357 17.1228 4.16667 16.6663 4.16667H3.33301ZM0.833008 5C0.833008 3.6231 1.9561 2.5 3.33301 2.5H16.6663C18.0432 2.5 19.1663 3.6231 19.1663 5V15C19.1663 16.3769 18.0432 17.5 16.6663 17.5H3.33301C1.9561 17.5 0.833008 16.3769 0.833008 15V5Z"
                              fill=""
                            />
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M0.983719 4.52215C1.24765 4.1451 1.76726 4.05341 2.1443 4.31734L9.99975 9.81615L17.8552 4.31734C18.2322 4.05341 18.7518 4.1451 19.0158 4.52215C19.2797 4.89919 19.188 5.4188 18.811 5.68272L10.4776 11.5161C10.1907 11.7169 9.80879 11.7169 9.52186 11.5161L1.18853 5.68272C0.811486 5.4188 0.719791 4.89919 0.983719 4.52215Z"
                              fill=""
                            />
                          </g>
                        </svg>
                      </span>
                      <input
                        className="w-full rounded border border-stroke bg-gray py-3 pl-11.5 pr-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary"
                        type="email"
                        name="emailAddress"
                        id="emailAddress"
                        onChange={(e:any)=>{
                          setemail(e.target.value)
                          console.log(e.target.value)
                        }}
                      />
                    </div>
                  </div>




                  
                  <div className="mb-5.5">
                    <label
                      className="mb-3 block text-sm font-medium text-black dark:text-white"
                      htmlFor="Username"
                    >
                      Mot de passe
                    </label>
                    <input
                      className="w-full rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary"
                      type="password"
                      name="Username"
                      id="Password"
                      placeholder="Password"
                      onChange={(e:any)=>{
                        setpassword(e.target.value)
                        console.log(e.target.value)
                      }}
                    />
                  </div>


                  <div className="mb-5.5">
                    <label
                      className="mb-3 block text-sm font-medium text-black dark:text-white"
                      htmlFor="Username"
                    >
Entrez à nouveau le mot de passe                    </label>
                    <input
                      className="w-full rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary"
                      type="Password"
                      name="retrypassword"
                      id="retrypassword"
                      placeholder="Entrez à nouveau le mot de passe"
                      onChange={(e:any)=>{
                        setpasswordrep(e.target.value)
                        console.log(e.target.value)
                      }}
                    />
                  </div>

                  <label
                      className="mb-3 block text-sm font-medium text-black dark:text-white p-1"
                      htmlFor="forsexe" 
                    >
                       Sexe
                    </label>
    <div className="flex flex-wrap p-2" >
      <div className="flex items-center me-4">
        <input
        onChange={(e:any)=> {
          console.log(e.target.value)
          setsexe(e.target.value)
         }
        }
          id="red-radio"
          type="radio"
          value="Homme"
          name="radio"
          className="w-4 h-4 text-red-600 bg-gray-100 border-gray-300 focus:ring-red-500 dark:focus:ring-red-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
        />
        <label htmlFor="red-radio" className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Homme</label>
      </div>
      <div className="flex items-center me-4">
        <input
        defaultChecked
        onChange={(e:any)=> {
          console.log(e.target.value)
          setsexe(e.target.value)
         }
        }
          id="green-radio"
          type="radio"
          value="Famme"
          name="radio"
          className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 focus:ring-green-500 dark:focus:ring-green-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
        />
        <label htmlFor="green-radio" className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Famme</label>
      </div>
    </div>
                  <div className="mb-5.5">
                    <label
                      className="mb-3 block text-sm font-medium text-black dark:text-white"
                      htmlFor="Username"
                    >
                        Type d’abonnement
                    </label>
                  <div className="relative z-20 bg-transparent dark:bg-form-input">
                    <select className="relative z-20 w-full appearance-none rounded border border-stroke bg-transparent py-3 px-5 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
                      onChange={(e:any) => {
                        onchangeSelect(e)
                      }}>
                                            <option value="">Type d'abonnement</option>

                    {type_abonnement.map((item:any) => (
                      <option key={item._id} value={item._id}>
                        {item.type}
                      </option>
                    ))}
                    </select>
                    </div>
                    </div>

                    <div className="mb-5.5">
                    <label
                      className="mb-3 block text-sm font-medium text-black dark:text-white"
                      htmlFor="Username"
                    >
Periode                    </label>
                  <div className="relative z-20 bg-transparent dark:bg-form-input">
                    <select className="relative z-20 w-full appearance-none rounded border border-stroke bg-transparent py-3 px-5 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
       onChange={(e:any) =>{ 
        console.log(e.target.value)
setperiod(e.target.value)
        onchangePrix(e)}}   >
                    <option value="">Periode</option>
                    {type_Period.map((item:any) => (
                      <option key={item._id} value={item._id}>
                        {item.periode}
                      </option>
                    ))}

                    </select>
                    </div>
                    </div>


                  <div className="mb-5.5">
                    <label
                      className="mb-3 block text-sm font-medium text-black dark:text-white"
                      htmlFor="Username"
                    >
                     Date Debut:
                    </label>
                    <input
                      className="w-full rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary"
                      type="Date"
                      name="Username"
                      id="Username"
                      onChange={(e:any) => {
                        {
                          handleChangeDateDebut(e)

                        }
                      }}
                    />
                  </div>
                  <div className="mb-5.5">
                    <label
                      className="mb-3 block text-sm font-medium text-black dark:text-white"
                      htmlFor="Username"
                    >
                     Date Fin:
                    </label>
                    <input
                      className="w-full rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary"
                      type="Date"
                      name="Username"
                      id="Username"
                      defaultValue={Datefin}
                    />
                  </div>



                  <div className="mb-5.5">
                    <label
                      className="mb-3 block text-sm font-medium text-black dark:text-white"
                      htmlFor="Username"
                    >
                        Cours
                    </label>
                  <div className="relative z-20 bg-transparent dark:bg-form-input">
                  <Select options={Hotels} onChange={setHandle} isMulti />

                    </div>
                    </div>
                    <label
                      className="mb-3 block text-sm font-medium text-black dark:text-white"
                      htmlFor="Username"
                    >
                        Coach Prive
                    </label>
    <div className="flex flex-wrap">
      <div className="flex items-center me-4">
        <input
        onChange={()=> {
          console.log("true")
          setcoachprive(true)
          if (prix !== undefined) {
            const newPrix = prix.valueOf() + 250;
            setprix(new Number(newPrix));
          }}
        }

          id="red-radio"
          type="radio"
          value=""
          name="colored-radio"
          className="w-4 h-4 text-red-600 bg-gray-100 border-gray-300 focus:ring-red-500 dark:focus:ring-red-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
        />
        <label htmlFor="red-radio" className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Oui</label>
      </div>
      <div className="flex items-center me-4">
        <input
        defaultChecked
        onChange={()=> {
          console.log("false")
          setcoachprive(false)
          if (prix !== undefined) {
            const newPrix = prix.valueOf() - 250;
            setprix(new Number(newPrix));
          }
        }}
          id="green-radio"
          type="radio"
          value=""
          name="colored-radio"
          className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 focus:ring-green-500 dark:focus:ring-green-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
        />
        <label htmlFor="green-radio" className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Non</label>
      </div>
    </div>

{coachprive && (
                    <div className="mb-5.5 p-3">
                    <label
                      className="mb-3 block text-sm font-medium text-black dark:text-white"
                      htmlFor="Username"
                    >
Coach Prive                    </label>
                  <div className="relative z-20 bg-transparent dark:bg-form-input">
                    <select className="relative z-20 w-full appearance-none rounded border border-stroke bg-transparent py-3 px-5 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
       onChange={(e:any) =>{ 
        console.log(e.target.value)
        setidcoachpriver(e.target.value)
       }}   >
                    <option value="">Coach Prive</option>
                    {allcoachprive.map((item:any) => (
                      <option key={item._id} value={item._id}>
                        {item.Fullname}
                      </option>
                    ))}

                    </select>
                    </div>
                    </div>

)}
                    <div className="mb-5.5">
                    <label
                      className="mb-3 block text-sm font-medium text-black dark:text-white"
                      htmlFor="Username"
                    >
                        Prix
                    </label>
                    <input
                      className="w-full rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary"
                      type="number"
                      name="prix"
                      id="prix"
                      disabled
                      placeholder=""
                      defaultValue={prix !== undefined ? prix.toString() : undefined}
                      />
                  </div>

                  <div className="mb-5.5">
                    <label
                      className="mb-3 block text-sm font-medium text-black dark:text-white"
                      htmlFor="Username"
                    >
Montant à payer                   
 </label>
                    <input
                      className="w-full rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary"
                      type="Number"
                      name="Username"
                      id="Username"
                      placeholder=""
                      defaultValue="0"
                      onChange={(e:any) => {
                        {
                          onChangeInputReste(e)
                        }
                      }}
                    />
                  </div>

                  <div className="mb-5.5">
                    <label
                      className="mb-3 block text-sm font-medium text-black dark:text-white"
                      htmlFor="Username"
                    >
                      Rest
                    </label>
                    <input
  className="w-full rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary"
  type="Number"
  name="Username"
  id="Username"
  placeholder=""
  defaultValue={rest ? rest.toString() : undefined}
/>

                  </div>
                  <div className="mb-5.5">
                    <label
                      className="mb-3 block text-sm font-medium text-black dark:text-white"
                      htmlFor="payment"
                    >
                    Date Paiement
                    </label>
                    <input
                      className="w-full rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary"
                      type="Date"
                      name="paiment"
                      id="payment"
                      onChange={(e:any) => {
                        {
                          console.log(e.target.value)
                          setdatepay(e.target.value)
                        }
                      }}
                    />
                  </div>

                  <div className="mb-5">
                  <label
                      className="mb-6 block text-sm font-medium text-black dark:text-white"
                      htmlFor="Username"
                    >
                        Commentaire
                    </label>
                    <div className="relative">
                      <span className="absolute left-4.5 top-4">
                        <svg
                          className="fill-current"
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <g opacity="0.8" clipPath="url(#clip0_88_10224)">
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M1.56524 3.23223C2.03408 2.76339 2.66997 2.5 3.33301 2.5H9.16634C9.62658 2.5 9.99967 2.8731 9.99967 3.33333C9.99967 3.79357 9.62658 4.16667 9.16634 4.16667H3.33301C3.11199 4.16667 2.90003 4.25446 2.74375 4.41074C2.58747 4.56702 2.49967 4.77899 2.49967 5V16.6667C2.49967 16.8877 2.58747 17.0996 2.74375 17.2559C2.90003 17.4122 3.11199 17.5 3.33301 17.5H14.9997C15.2207 17.5 15.4326 17.4122 15.5889 17.2559C15.7452 17.0996 15.833 16.8877 15.833 16.6667V10.8333C15.833 10.3731 16.2061 10 16.6663 10C17.1266 10 17.4997 10.3731 17.4997 10.8333V16.6667C17.4997 17.3297 17.2363 17.9656 16.7674 18.4344C16.2986 18.9033 15.6627 19.1667 14.9997 19.1667H3.33301C2.66997 19.1667 2.03408 18.9033 1.56524 18.4344C1.0964 17.9656 0.833008 17.3297 0.833008 16.6667V5C0.833008 4.33696 1.0964 3.70107 1.56524 3.23223Z"
                              fill=""
                            />
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M16.6664 2.39884C16.4185 2.39884 16.1809 2.49729 16.0056 2.67253L8.25216 10.426L7.81167 12.188L9.57365 11.7475L17.3271 3.99402C17.5023 3.81878 17.6008 3.5811 17.6008 3.33328C17.6008 3.08545 17.5023 2.84777 17.3271 2.67253C17.1519 2.49729 16.9142 2.39884 16.6664 2.39884ZM14.8271 1.49402C15.3149 1.00622 15.9765 0.732178 16.6664 0.732178C17.3562 0.732178 18.0178 1.00622 18.5056 1.49402C18.9934 1.98182 19.2675 2.64342 19.2675 3.33328C19.2675 4.02313 18.9934 4.68473 18.5056 5.17253L10.5889 13.0892C10.4821 13.196 10.3483 13.2718 10.2018 13.3084L6.86847 14.1417C6.58449 14.2127 6.28409 14.1295 6.0771 13.9225C5.87012 13.7156 5.78691 13.4151 5.85791 13.1312L6.69124 9.79783C6.72787 9.65131 6.80364 9.51749 6.91044 9.41069L14.8271 1.49402Z"
                              fill=""
                            />
                          </g>
                          <defs>
                            <clipPath id="clip0_88_10224">
                              <rect width="20" height="20" fill="white" />
                            </clipPath>
                          </defs>
                        </svg>
                      </span>

                      <textarea
                                      onChange={(e:any) => {
                                        {
                                          console.log(e.target.value)
                                          setbio(e.target.value)
                
                                        }
                                      }}
                        className="w-full rounded border border-stroke bg-gray py-3 pl-11.5 pr-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary"
                        name="bio"
                        id="bio"
                        rows={6}
                        placeholder="Écrivez votre Commentaire ici"
                      ></textarea>
                    </div>
                  </div>

                  <div className="flex justify-end gap-4.5">
                    <button
                      className="flex justify-center rounded border border-stroke py-2 px-6 font-medium text-black hover:shadow-1 dark:border-strokedark dark:text-white"
                      type="button"
                      onClick={()=> navigate("/user/listUser")
                    }
                    >
                      Annuler
                    </button>
                    <button
                      className="flex justify-center rounded bg-primary py-2 px-6 font-medium text-gray hover:shadow-1"
                      type="button"
                      onClick={ajouter}

                    >
                      Sauvegarder
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div className="col-span-5 xl:col-span-2">
            <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
              <div className="border-b border-stroke py-4 px-7 dark:border-strokedark">
                <h3 className="font-medium text-black dark:text-white">
Ta photo                </h3>
              </div>
              <div className="p-7">
                <form >
                  <div className="mb-4 flex items-center gap-3">
                    <div className="h-14 w-14 rounded-full">
                      <img src={userThree} alt="User" />
                    </div>
                    <div>
                      <span className="mb-1.5 text-black dark:text-white">
                      Modifiez votre photo
                      </span>

                    </div>
                  </div>

                  <div
                    id="FileUpload"
                    className="relative mb-5.5 block w-full cursor-pointer appearance-none rounded border-2 border-dashed border-primary bg-gray py-4 px-4 dark:bg-meta-4 sm:py-7.5"
                  >
                    <input
                      type="file"
                      name='file'
                      accept="image/*"
                      // onChange={(e:any) => {setchangenameImg(e.target.files[0])
                      //   setselectfile(e.target.files[0])}}
                      className="absolute inset-0 z-50 m-0 h-full w-full cursor-pointer p-0 opacity-0 outline-none"
                    />
                    <div className="flex flex-col items-center justify-center space-y-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-stroke bg-white dark:border-strokedark dark:bg-boxdark">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M1.99967 9.33337C2.36786 9.33337 2.66634 9.63185 2.66634 10V12.6667C2.66634 12.8435 2.73658 13.0131 2.8616 13.1381C2.98663 13.2631 3.1562 13.3334 3.33301 13.3334H12.6663C12.8431 13.3334 13.0127 13.2631 13.1377 13.1381C13.2628 13.0131 13.333 12.8435 13.333 12.6667V10C13.333 9.63185 13.6315 9.33337 13.9997 9.33337C14.3679 9.33337 14.6663 9.63185 14.6663 10V12.6667C14.6663 13.1971 14.4556 13.7058 14.0806 14.0809C13.7055 14.456 13.1968 14.6667 12.6663 14.6667H3.33301C2.80257 14.6667 2.29387 14.456 1.91879 14.0809C1.54372 13.7058 1.33301 13.1971 1.33301 12.6667V10C1.33301 9.63185 1.63148 9.33337 1.99967 9.33337Z"
                            fill="#3C50E0"
                          />
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M7.5286 1.52864C7.78894 1.26829 8.21106 1.26829 8.4714 1.52864L11.8047 4.86197C12.0651 5.12232 12.0651 5.54443 11.8047 5.80478C11.5444 6.06513 11.1223 6.06513 10.8619 5.80478L8 2.94285L5.13807 5.80478C4.87772 6.06513 4.45561 6.06513 4.19526 5.80478C3.93491 5.54443 3.93491 5.12232 4.19526 4.86197L7.5286 1.52864Z"
                            fill="#3C50E0"
                          />
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M7.99967 1.33337C8.36786 1.33337 8.66634 1.63185 8.66634 2.00004V10C8.66634 10.3682 8.36786 10.6667 7.99967 10.6667C7.63148 10.6667 7.33301 10.3682 7.33301 10V2.00004C7.33301 1.63185 7.63148 1.33337 7.99967 1.33337Z"
                            fill="#3C50E0"
                          />
                        </svg>
                      </span>
                      <p>
                        <span className="text-primary">Cliquez pour télécharger</span> or
                        drag and drop
                      </p>
                      <p className="mt-1.5">SVG, PNG, JPG or GIF</p>
                      <p>(max, 800 X 800px)</p>
                    </div>
                  </div>

                  <div className="flex justify-end gap-4.5">
                    <button 
                      className="flex justify-center rounded border border-stroke py-2 px-6 font-medium text-black hover:shadow-1 dark:border-strokedark dark:text-white"
                      type="button"
                     
                    >
                      Annuler
                    </button>
                    <button
                      className="flex justify-center rounded bg-primary py-2 px-6 font-medium text-gray hover:bg-opacity-70"
                      type="button"
                    >
                      Sauvegarder
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Settings;
