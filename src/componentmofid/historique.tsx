import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Button,Label, Modal, TextInput } from 'flowbite-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { UserDataContext } from '../App';
import { useContext } from 'react';


const ProjectCard = () => {
  const userData = useContext(UserDataContext);

  const navigate = useNavigate();
  const accessToken = localStorage.getItem('accessToken');
  const config = {
    headers: {
      'Authorization': accessToken,
    }
  };
  const [showModal, setShowModal1] = useState(false);
  const [historiqueId, SetHistoriqueId] = useState([
    {
      consultation: {
        _id  : "" , 
        adherant_id: {
          Fullname: "" , 
          telephone : ""
        },
        num_abonnement: 0,
        periode_id: {
          prix: 0 , 
          type_id : {
            type : ""
          }
        }
      },
      montant_paiement: 0,
      date_paiement: "",
      reste: 0 , 
      paiements : [ {
        reste : 0 , 
        date_paiement : "" , 
        montant_paiement : "" , 
      }]
    }
  ]);
  const gethistoriqueById = async (id:any) => {
    try {
      setShowModal1(true)
      await axios
        .get("http://localhost:2000/paiement/historique/"+id , config)
        .then((response) => {
     {     console.log(response.data)
          SetHistoriqueId(response?.data);}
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

  const openModal1 = () => {
    setShowModal1(true);
  };

  const closeModal1 = () => {
    setShowModal1(false);
  };



  

  const [reglement, SetReglement] = useState([{consultation_id: {
    _id: "",
    adherant_id: {
      Fullname: "",
      telephone:""
    },
    num_abonnement: 0,
    periode_id: {
      prix: 0
    }
  },
  montant_paiement: 0,
  date_paiement: "",
  reste: 0,
  prix: 0
}]);
  
  const [data, SetData] = useState([
    {consultation_id: {
    _id: "",
    adherant_id: {
      Fullname: "",
      telephone:""
    },
    num_abonnement: 0,
    periode_id: {
      prix: 0
    }
  },
  montant_paiement: 0,
  date_paiement: "",
  reste: 0,
  prix: 0
}]);
const [index,SetIndex]=useState(0)
const [size,SetSize]=useState(5)
  const gethistorique = async () => {
    try {
      await axios
        .post("http://localhost:2000/paiement/historique", {
          index , size
        } , config)
        .then((response) => {
          console.log(response.data)
          SetReglement(response?.data);
          SetData(response?.data)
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
    gethistorique();
  },[index , size]);


  const filternum_abonnement = (param:string) => {
    if (!param) {
      SetData(reglement);
    } else {
      const array = reglement.filter(
        ( item ) => String(item?.consultation_id?.adherant_id?.telephone).indexOf(param) > -1
      );
     
      if (array.length > 0) {
       
        SetData(array);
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
     {userData?.isAdmin === true  ? (
      <p>
        vous n'êtes pas autorisé à accéder à cette ressource
      </p>
     ):(
      <div className="flex flex-wrap -mx-3 mb-5">
      <div className="w-full max-w-full px-3 mb-6 mx-auto">
        <div className="relative flex-[1_auto] flex flex-col break-words min-w-0 bg-clip-border rounded-[.95rem] bg-white m-5">
          <div className="relative flex flex-col min-w-0 break-words border border-dashed bg-clip-border rounded-2xl border-stone-200 bg-light/30">
            <div className="px-9 pt-5 flex justify-between items-stretch flex-wrap min-h-[70px] pb-0 bg-transparent">
              <h3 className="flex flex-col items-start justify-center m-2 ml-0 font-medium text-xl/tight text-dark">
                <span className="mr-3 font-semibold text-dark">Historique</span>
              </h3>
              <div className="relative flex flex-wrap items-center my-2">
                <input
                  type="text"
                  placeholder="Search projects"
                  onChange={(e:any) => Searche(e)}
                  className="px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-primary"
                />
              </div>
            </div>
            <div className="flex-auto block py-8 pt-6 px-9">
              <div className="overflow-x-auto">
                <table className="w-full my-0 align-middle text-dark border-neutral-200">
                  <thead className="align-bottom">
                    <tr className="font-semibold text-[0.95rem] text-secondary-dark">
                    <th className="pb-3 pr-12 text-end min-w-[100px]">N°Abonnement	</th>
                      <th className="pb-3 text-start min-w-[175px]">Nom</th>
                      <th className="pb-3 text-end min-w-[100px]">N°Téléphone</th>
                      <th className="pb-3 pr-12 text-end min-w-[175px]">Abonnement</th>

                   <th className="pb-3 pr-12 text-end min-w-[100px]">Periode</th>
                      <th className="pb-3 pr-12 text-end min-w-[100px]">Prix</th>
                      <th className="pb-3 pr-12 text-end min-w-[150px]">Montant payé</th>
                      <th className="pb-3 pr-12 text-end min-w-[100px]">Reste</th>
                      <th className="pb-3 pr-12 text-end min-w-[175px]">Date de Debut</th>
                      <th className="pb-3 pr-12 text-end min-w-[175px]">Date de Fin	</th>
                      <th className="pb-3 pr-12 text-end min-w-[100px]">Actions</th>


                    </tr>
                  </thead>
                  <tbody>
                    {data.map((item:any, index:any) => (
                      <tr key={index} className="border-b border-dashed last:border-b-0">
                                                <td className="p-3 pr-0 ">
                                <span className="font-semibold text-light text-md/normal">{item?.consultation_id?.num_abonnement}</span>
                              </td>
                        <td className="p-3 pl-0">
                          <div className="flex items-center">
                            <div className="relative inline-block shrink-0 rounded-2xl me-3">
                              <img src={`http://localhost:2000/images/Adherent/${item?.consultation_id?.adherant_id.img}`} className="w-[50px] h-[50px] inline-block shrink-0 rounded-2xl" alt="" />
                            </div>
                            <div className="flex flex-col justify-start">
                              <a href="javascript:void(0)" className="mb-1 font-semibold transition-colors duration-200 ease-in-out text-lg/normal text-secondary-inverse hover:text-primary">{item?.consultation_id?.adherant_id.Fullname}</a>
                            </div>
                          </div>
                        </td>
                        <td className="p-3 pr-0">
                          <span className="font-semibold text-light-inverse text-md/normal">                      {item?.consultation_id?.adherant_id?.telephone}
                        </span>
                        </td>
                        <td className="p-3 pr-0 ">
                                <span className="font-semibold text-light text-md/normal">  {item?.consultation_id?.periode_id?.type_id?.type}</span>
                              </td>
                              <td className="p-3 pr-0">
                              <span className="font-semibold text-light text-md/normal"> {item?.consultation_id?.periode_id?.periode}</span>
                              </td>
                              <td className="p-3 pr-0">
                              <span className="font-semibold text-light text-md/normal">{item?.prix}
</span>
                              </td>
                              <td className="p-3 pr-0">
                              <span className="font-semibold text-light text-md/normal">{item?.montant_paiement}
</span>
                              </td>
                              <td className="p-3 pr-0">
                              <span className="font-semibold text-light text-md/normal">{item?.reste}

</span>
                              </td>
                              <td className="p-3 pr-0">
                              <span className="font-semibold text-light text-md/normal">{item?.consultation_id?.date_debut?.split('T')[0]}

</span>
                              </td>
                              <td className="p-3 pr-0">
                              <span className="font-semibold text-light text-md/normal">{item?.consultation_id?.date_fin?.split('T')[0]}

</span>
                              </td>
                              <td className="p-3 pr-0">
                              <div className="flex items-center">
                                <button onClick={()=> 
                                  
                                  gethistoriqueById(item.consultation_id._id)
                                  }>

                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
      <path d="M10 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
      <path fillRule="evenodd" d="M.664 10.59a1.651 1.651 0 0 1 0-1.186A10.004 10.004 0 0 1 10 3c4.257 0 7.893 2.66 9.336 6.41.147.381.146.804 0 1.186A10.004 10.004 0 0 1 10 17c-4.257 0-7.893-2.66-9.336-6.41ZM14 10a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" clipRule="evenodd" />
    </svg>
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

<Modal show={showModal} size="md" onClose={closeModal1} popup style={{ marginTop: '60px' }}>
  <Modal.Header>
    <div className="modal-header flex justify-between p-4">
      <h5 className="text-lg font-bold">              Information Personnelle
</h5>
      <div>
        <i
          className="fa fa-close cursor-pointer"
          aria-label="Close"
          data-dismiss="modal"
        ></i>
      </div>
    </div>
  </Modal.Header>
  <Modal.Body>
    <div className="modal-body p-4">
      <div className="space-y-6">
        <div className="overflow-x-auto">
        <div className="text-1xl font-bold text-gray-900 dark:text-dark">     
        {historiqueId.map((h, i) =>(
                    <div className="text-center" key={i}>
                    <label className="mr-3">N°Abonnement: {h?.consultation?.num_abonnement}</label>
                    <label className="mr-3">Nom: {h?.consultation?.adherant_id?.Fullname}</label>
                    <label className="mr-3">Téléphone: {h?.consultation?.adherant_id?.telephone}</label>
                    <label className="mr-3">Abonnement: {h?.consultation?.periode_id?.type_id?.type}</label>
                    <label className="mr-3">Prix: {h?.consultation?.periode_id?.prix}</label>
                  <div >
                  <table className="w-full mb-4 min-w-max table-auto text-center">
              <thead>
                <tr>
                  <th className="border-b border-blue-gray-100 bg-blue-gray-50 p-4">
                    Date de Paiement
                  </th>
                  <th className="border-b border-blue-gray-100 bg-blue-gray-50 p-4">
                  Montant payé
                  </th>
                </tr>
              </thead>
              <tbody>
              {h?.paiements?.map((paiement:any, j:any) => (
        <tr key={j} className="text-center border-b border-blue-gray-50">
          <td className="p-2">
            {paiement?.date_paiement.split('T')[0]}
          </td>
          <td className="p-2">
            {paiement?.montant_paiement}
          </td>
        </tr>
      ))}
              </tbody>
            </table>
            <label className="text-red-500 text-lg font-semibold mt-5 pt-5">
                        reste: {h?.paiements?.slice(-1)[0]?.reste}
                      </label>
                    </div>
                  </div>
                ))}
        </div>
      </div>
    </div>
    </div>
  </Modal.Body>
  <Modal.Footer>
    <Button onClick={() => setShowModal1(false)} style={{ backgroundColor: 'red', float: 'right', color: 'white' }}>
      Decline
    </Button>
  </Modal.Footer>
</Modal>
    </div>
     )}

    </>

  );
};

export default ProjectCard;
