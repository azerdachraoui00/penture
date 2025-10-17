import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useContext} from 'react';
import { UserDataContext } from '../App';
import { VscTrash } from "react-icons/vsc";
import { HiOutlineExclamationCircle } from "react-icons/hi";
import { Button, Modal } from "flowbite-react";
import toast from 'react-hot-toast';


const ProjectCard = () => {
    const [id , setId ] = useState<String>()
    const [openModal, setOpenModal] = useState(false);
  const userData = useContext(UserDataContext);

  const navigate = useNavigate();
  const accessToken = localStorage.getItem('accessToken');
  const config = {
    headers: {
      'Authorization': accessToken,
    }
  };


  const [evenement, setevenement] = useState([
    {
        img : "" , 
        title : "" , 
        text : "" , 
        _id : "" , 
    }
  ]);
  const gethistorique = async () => {
    try {
      await axios
        .get("http://localhost:2000/event/getall")
        .then((response) => {
          console.log(response.data)
          setevenement(response?.data);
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
  const detail= (id:any) => {
    navigate(`/detail` ,  { state: { id }});
}
const deleteevent = async (id: any) => {
    try {

      const response = await axios.delete(`http://localhost:2000/event/delete/${id}`, config );
      toast.success(
        <b>
          Delete avec Success
        </b>
      )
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
                <span className="mr-3 font-semibold text-dark"></span>
              </h3>
              <div className="relative flex flex-wrap items-center my-2">
                <button
                  type="button"
                  className="px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-primary"
                >
                    Ajouter
                    </button>
              </div>
            </div>
            <div className="flex-auto block py-8 pt-6 px-9">
              <div className="overflow-x-auto">
              <table className="w-full my-0 align-middle text-dark border-neutral-200">
                  <thead className="align-bottom">
                    <tr className="font-semibold text-[0.95rem] text-secondary-dark">
                    <th className="pb-3 text-start min-w-[175px]">Index </th>

                      <th className="pb-3 text-start min-w-[175px]">title</th>
                      <th className="pb-3 pr-12 text-start min-w-[175px]">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    
                    {evenement.map((item, index) => (

                      <tr key={index} className="border-b border-dashed last:border-b-0" >
                
                                <td className="p-3 pr-0">
                          <span className="font-semibold text-light-inverse text-md/normal">{index}</span>
                        </td>
                        <td className="p-3 pl-0">
                          <div className="flex items-center">
                            <button onClick={()=>     { detail(item._id)
                          }}>

                            <div className="relative inline-block shrink-0 rounded-2xl me-3">
                               <img src={`http://localhost:2000/images/evenement/${item?.img}`} className="w-[50px] h-[50px] inline-block shrink-0 rounded-2xl" alt="" />
                            </div>
                            </button>

                            <div className="flex flex-col justify-start">
                              <a href="javascript:void(0)" className="mb-1 font-semibold transition-colors duration-200 ease-in-out text-lg/normal text-secondary-inverse hover:text-primary">{item?.title}</a>
                            </div>
                          </div>
                        </td>
                        <td className="p-3 pr-0">
                              <div className="flex items-center space-x-3.5">
    <button  onClick={()=> { 
        setId(item?._id)
        setOpenModal(true)}}>
 <div
      style={{
        backgroundColor: '#ffffffff',
      }}
    >
      <VscTrash
        style={{
          color: '#64748B',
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
            </div>
          </div>
        </div>
      </div>
      <Modal show={openModal} size="md" onClose={() => setOpenModal(false)} popup style={{ marginTop: '130px' }}>
        <Modal.Header />
        <Modal.Body>
          <div className="text-center">
            <HiOutlineExclamationCircle className="mx-auto mb-4 h-14 w-14 text-gray-400 dark:text-gray-200" />
            <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
            Êtes-vous sûr de vouloir supprimer ce produit ?            </h3>
            <div className="flex justify-center gap-4">
              <Button color="failure"        style={{ backgroundColor: 'red' }}
 onClick={() => {
    console.log(id)
    deleteevent(id)
    setOpenModal(false)}}>
                {"Yes, I'm sure"}
              </Button>
              <Button color="gray" onClick={() => setOpenModal(false)}>
                No, cancel
              </Button>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default ProjectCard;
