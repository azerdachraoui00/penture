import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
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

  const detail = (id: any) => {
    console.log(id)
    navigate(`/profilereclamations`, { state: { id } });
  }

  const [reglement, setReglement] = useState([{
    _id: "",
    category: " ",
    text: " ",
    title: " ",
    responsable: {
      img: " ",
      Fullname: " "
    }
  }]);

  const getHistorique = async () => {
    try {
      const response = await axios.get("http://localhost:2000/reclamations/getall", config);
      console.log(response.data);
      setReglement(response.data);
      SetData(response?.data)
    } catch (error: any) {
      if (error.response.data.msg === "Invalid Authentication") {
        localStorage.removeItem('accessToken');
        navigate("/")
      } else {
        console.log(error)
      }
    }
  };

  useEffect(() => {
    getHistorique();
  }, []);

  const [data, SetData] = useState([{
    _id: "",
    category: " ",
    text: " ",
    title: " ",
    responsable: {
      img: " ",
      Fullname: " "
    }
  }])

  const filternum_abonnement = (param: string) => {
    if (!param) {
      SetData(reglement);
    } else {
      const array = reglement.filter(
        (item) => String(item?.responsable.Fullname).toLowerCase().includes(param.toLowerCase())
      );

      if (array.length > 0) {
        SetData(array);
      } else {
        SetData([]);
      }
    }
  };

  const Searche = (e: any) => {
    const { value } = e.target;
    filternum_abonnement(value)
  }

  return (
    <>
      {userData?.isBlocked === true ? (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
          <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center">
            <div className="mb-6">
              <svg className="w-16 h-16 mx-auto text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Accès Refusé</h3>
            <p className="text-gray-600 mb-6">
              Vous n'êtes pas autorisé à accéder à cette ressource.
            </p>
            <button
              onClick={() => navigate("/")}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition duration-200"
            >
              Retour à l'accueil
            </button>
          </div>
        </div>
      ) : (
        <div className="min-h-screen bg-gray-50 p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Gestion des Réclamations</h1>
                  <p className="text-gray-600 mt-2">Liste de toutes les réclamations du système</p>
                </div>
    
              </div>

              {/* Search Bar */}
              <div className="bg-white rounded-xl shadow-sm p-4 md:p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                          <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"></path>
                        </svg>
                      </div>
                      <input
                        onChange={Searche}
                        type="text"
                        placeholder="Rechercher par nom de responsable..."
                        className="pl-10 pr-4 py-3 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-600">Total: {data.length}</span>
                    <button
                      onClick={getHistorique}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition duration-200"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                      </svg>
                      Actualiser
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Table Container */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-blue-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">Index</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">Responsable</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">Titre</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">Description</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">Catégorie</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {data.length > 0 ? (
                      data.map((item, index) => (
                        <tr
                          key={index}
                          onClick={() => detail(item._id)}
                          className="hover:bg-blue-50 cursor-pointer transition duration-150 transform hover:scale-[1.01]"
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="text-sm font-medium text-gray-900 bg-blue-100 px-3 py-1 rounded-full">
                              {index + 1}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10">
                                <img
                                  src={`http://localhost:2000/images/responsable/${item?.responsable?.img}`}
                                  className="h-10 w-10 rounded-full object-cover border-2 border-white shadow-sm"
                                  alt={item?.responsable?.Fullname}
                                  onError={(e) => {
                                    e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23d1d5db'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'%3E%3C/path%3E%3C/svg%3E";
                                  }}
                                />
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">{item?.responsable?.Fullname}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900 font-medium">{item?.title}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-600 max-w-xs truncate">{item?.text}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                              {item?.category}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="px-6 py-24 text-center">
                          <div className="flex flex-col items-center justify-center">
                            <svg className="w-16 h-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                            <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune réclamation trouvée</h3>
                            <p className="text-gray-500">Essayez de modifier vos critères de recherche</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-600">
                STB Direct v2.2.5 • Copyright © 2025 STB Bank
              </p>
            </div>
          </div>

          {/* Loading Overlay (optional) */}
          {data.length === 0 && reglement.length > 0 && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white p-6 rounded-lg shadow-xl">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                <p className="mt-4 text-gray-700">Chargement des données...</p>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default ProjectCard;