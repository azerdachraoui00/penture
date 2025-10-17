// components/MachineHistoryPage.tsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate, useParams } from "react-router-dom";
import { UserDataContext } from '../App';
import { useContext } from 'react';

interface HistoriqueEtat {
  machine_id: number;
  état?: string;
  atelier?: string;
  cycle_id: string;
  timestamp: string;
  consommation_prevue?: number;
  consommation_reelle?: number;
  detection_fuite?: boolean;
  niveau_alerte?: string;
  puissance?: number;
  type?: string;
  debugName?: string;
}

interface HistoriqueTemperature {
  machine_id: number;
  temperature: number;
  unité: string;
  timestamp: string;
  cycle_id: string;
  seuil_dépassé?: boolean;
  type?: string;
  debugName?: string;
}

interface HistoriqueDebit {
  machine_id: number;
  volume_litres: number;
  debit_total: number;
  impulsions: number;
  timestamp: string;
  cycle_id: string;
  detection_fuite?: boolean;
  niveau_alerte?: string;
  type?: string;
  debugName?: string;
  volume_par_impulsion?: number;
}

interface StatistiquesConsommation {
  consommation_moyenne: number;
  consommation_max: number;
  consommation_min: number;
  ecart_type: number;
  total_cycles: number;
  fuites_detectees: number;
}

interface StatistiquesTemperature {
  _id?: number;
  temp_moyenne: number;
  temp_max: number;
  temp_min: number;
  nb_mesures_temp: number;
}

interface StatistiquesEau {
  _id?: number;
  volume_total: number;
  impulsions_total: number;
  nb_mesures_eau: number;
}

interface StatistiquesMachine {
  consommation: StatistiquesConsommation;
  temperature: StatistiquesTemperature;
  eau: StatistiquesEau;
}

interface HistoriqueResponse {
  success: boolean;
  machine_id: number;
  periode: string;
  pagination: {
    page: number;
    pages: number;
    total: number;
  };
  statistiques: StatistiquesMachine;
  historique: {
    etats: HistoriqueEtat[];
    temperatures: HistoriqueTemperature[];
    consommation_eau: HistoriqueDebit[];
  };
}

const MachineHistoryPage = () => {
  const userData = useContext(UserDataContext);
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const machineId = parseInt(id || '0');
  
  const accessToken = localStorage.getItem('accessToken');
  const config = {
    headers: {
      'Authorization': accessToken,
    }
  };

  const [historique, setHistorique] = useState<HistoriqueResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'etats' | 'temperature' | 'consommation'>('temperature');
  const [periode, setPeriode] = useState<'24h' | '7j' | '30j'>('7j');
  const [currentPage, setCurrentPage] = useState(1);

  console.log("User Data:", machineId);
  const loadMachineHistory = async () => {
    try {
      setLoading(true);
      const response = await axios.get<HistoriqueResponse>(
        `http://localhost:2000/api/historique/machine/${machineId}`,
        config
      );
      
      if (response.data.success) {
        setHistorique(response.data);
      }
    } catch (error: any) {
      if (error.response?.data?.msg === "Invalid Authentication") {
        localStorage.removeItem('accessToken');
        navigate("/");
      } else {
        console.error('Erreur historique:', error);
        toast.error("Erreur lors du chargement de l'historique");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (machineId) {
      loadMachineHistory();
    }
  }, [machineId, periode, currentPage]);

  // Formater la date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };
  // Calculer la consommation moyenne
  const getConsommationMoyenne = () => {
    if (!historique?.statistiques.consommation.consommation_moyenne) return '0.00';
    return historique.statistiques.consommation.consommation_moyenne.toFixed(2);
  };

  // Compter les fuites détectées dans les données de débit
  const getFuitesDetectees = () => {
    if (!historique) return 0;
    
    let fuitesCount = 0;
    
    // Compter les fuites dans les états
    if (Array.isArray(historique.historique.etats)) {
      fuitesCount += historique.historique.etats.filter(etat => 
        etat.detection_fuite === true
      ).length;
    }
    
    // Compter les fuites dans les données de débit
    if (historique.historique.consommation_eau && Array.isArray(historique.historique.consommation_eau)) {
      fuitesCount += historique.historique.consommation_eau.filter(debit => 
        debit.detection_fuite === true || 
        debit.type === 'debit_fuite' ||
        debit.niveau_alerte === 'critique'
      ).length;
    }
    
    return fuitesCount;
  };

  // Vérifier si un débit a une fuite
  const hasFuite = (debit: HistoriqueDebit): boolean => {
    return (
      debit.detection_fuite === true || 
      debit.type === 'debit_fuite' ||
      debit.niveau_alerte === 'critique'
    );
  };

  // Fonction helper pour vérifier si aucun données
  const hasNoData = (tab: string): boolean => {
    if (!historique) return true;
    
    switch (tab) {
      case 'temperature':
        return historique.historique.temperatures.length === 0;
      case 'consommation':
        return historique.historique.consommation_eau.length === 0;
      default:
        return true;
    }
  };

  // Navigation
  const goBackToMachines = () => {
    navigate("/machines");
  };

  const goToAllMachines = () => {
    navigate("/all-machines");
  };

  if (loading && !historique) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          <p className="mt-4 text-gray-600">Chargement de l'historique...</p>
        </div>
      </div>
    );
  }

  if (!historique) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Machine non trouvée</h2>
          <button 
            onClick={goBackToMachines}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            Retour aux machines
          </button>
        </div>
      </div>
    );
  }

  const fuitesTotal = getFuitesDetectees();

  return (
    <>
      {userData?.isBlocked === false ? (
        <div className="flex items-center justify-center min-h-screen">
          <h3 className="text-2xl font-bold text-red-600 dark:text-red-400">
            Vous n'êtes pas autorisé à accéder à cette ressource
          </h3>
        </div>
      ) : (
        <div className="min-h-screen bg-gray-50">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
            <div className="container mx-auto px-4 py-8">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
                <div className="mb-6 lg:mb-0">
                  <button 
                    onClick={goBackToMachines}
                    className="mb-4 flex items-center text-blue-100 hover:text-white transition duration-200"
                  >
                    <span className="mr-2">←</span>
                    Retour aux machines
                  </button>
                  <h1 className="text-3xl font-bold mb-2">
                    📊 Historique - Machine #{machineId}
                  </h1>
                  <p className="text-blue-100 text-lg">
                    {Array.isArray(historique.historique.etats) ? historique.historique.etats.length : 0} états enregistrés • 
                    Période: {periode === '24h' ? '24 heures' : periode === '7j' ? '7 jours' : '30 jours'}
                  </p>
                </div>
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={goToAllMachines}
                    className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-purple-50 transition duration-200 flex items-center"
                  >
                    📋 Toutes les Machines
                  </button>
                  <button 
                    onClick={() => navigate("/dashboard")}
                    className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition duration-200 flex items-center"
                  >
                    📈 Dashboard
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Cartes de statistiques */}
          <div className="container mx-auto px-4 -mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {/* Consommation moyenne */}
              <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
                <div className="flex items-center">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <span className="text-2xl">💧</span>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-sm font-medium text-gray-500">Consommation Moyenne</h3>
                    <p className="text-2xl font-bold text-gray-900">{getConsommationMoyenne()}L</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {historique.statistiques.consommation.total_cycles} cycles
                    </p>
                  </div>
                </div>
              </div>

              {/* Température moyenne */}
              <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
                <div className="flex items-center">
                  <div className="p-3 bg-red-100 rounded-lg">
                    <span className="text-2xl">🌡️</span>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-sm font-medium text-gray-500">Température Moyenne</h3>
                    <p className="text-2xl font-bold text-gray-900">
                      {historique.statistiques.temperature.temp_moyenne?.toFixed(1) || '0.0'}°C
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {historique.statistiques.temperature.nb_mesures_temp || 0} mesures
                    </p>
                  </div>
                </div>
              </div>

              {/* Volume total eau */}
              <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
                <div className="flex items-center">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <span className="text-2xl">⚡</span>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-sm font-medium text-gray-500">Volume Total Eau</h3>
                    <p className="text-2xl font-bold text-gray-900">
                      {historique.statistiques.eau.volume_total?.toFixed(0) || 0}L
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {historique.statistiques.eau.nb_mesures_eau || 0} mesures
                    </p>
                  </div>
                </div>
              </div>

              {/* Fuites détectées */}
              <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
                <div className="flex items-center">
                  <div className="p-3 bg-orange-100 rounded-lg">
                    <span className="text-2xl">🚨</span>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-sm font-medium text-gray-500">Fuite Détectées</h3>
                    <p className="text-2xl font-bold text-gray-900" style={{ 
                      color: fuitesTotal > 0 ? '#e74c3c' : '#27ae60' 
                    }}>
                      {fuitesTotal}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Sur {periode}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contrôles */}
          <div className="container mx-auto px-4 mb-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                <div className="flex flex-wrap gap-4">
                  {/* Sélecteur de période */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Période d'analyse
                    </label>
                    <select
                      value={periode}
                      onChange={(e) => setPeriode(e.target.value as any)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="24h">24 dernières heures</option>
                      <option value="7j">7 derniers jours</option>
                      <option value="30j">30 derniers jours</option>
                    </select>
                  </div>

                  {/* Onglets */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Type de données
                    </label>
                    <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
                      <button
                        onClick={() => setActiveTab('temperature')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition duration-200 ${
                          activeTab === 'temperature'
                            ? 'bg-white text-blue-600 shadow-sm'
                            : 'text-gray-600 hover:text-gray-900'
                        }`}
                      >
                        Température
                      </button>
                      <button
                        onClick={() => setActiveTab('consommation')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition duration-200 ${
                          activeTab === 'consommation'
                            ? 'bg-white text-blue-600 shadow-sm'
                            : 'text-gray-600 hover:text-gray-900'
                        }`}
                      >
                        Consommation
                      </button>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={loadMachineHistory}
                  disabled={loading}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition duration-200 flex items-center disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Actualisation...
                    </>
                  ) : (
                    <>
                      🔄 Actualiser
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Contenu des onglets */}
          <div className="container mx-auto px-4 mb-8">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              {/* En-tête du tableau */}
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-800">
                  {activeTab === 'etats' && 'Historique des États'}
                  {activeTab === 'temperature' && 'Historique des Températures'}
                  {activeTab === 'consommation' && 'Historique de Consommation d\'Eau'}
                </h2>
                <p className="text-gray-600 mt-1">
                  {activeTab === 'etats' && `${Array.isArray(historique.historique.etats) ? historique.historique.etats.length : 0} enregistrements`}
                  {activeTab === 'temperature' && `${historique.historique.temperatures.length} mesures`}
                  {activeTab === 'consommation' && `${historique.historique.consommation_eau.length} mesures`}
                </p>
              </div>
              {/* Tableau des températures */}
              {activeTab === 'temperature' && (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date/Heure
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Température
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Unité
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Statut
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {historique.historique.temperatures.map((temp, index) => (
                        <tr key={index} className="hover:bg-gray-50 transition duration-150">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {formatDate(temp.timestamp)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <span className="text-2xl mr-2">🌡️</span>
                              <span className={`text-lg font-semibold ${
                                temp.temperature > 80 ? 'text-red-600' : 
                                temp.temperature > 60 ? 'text-orange-600' : 'text-green-600'
                              }`}>
                                {temp.temperature}°C
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {temp.unité}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              temp.temperature > 80 ? 'bg-red-100 text-red-800' : 
                              temp.temperature > 60 ? 'bg-orange-100 text-orange-800' : 'bg-green-100 text-green-800'
                            }`}>
                              {temp.temperature > 80 ? 'Élevée' : 
                               temp.temperature > 60 ? 'Normale' : 'Basse'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Tableau de consommation d'eau */}
              {activeTab === 'consommation' && (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date/Heure
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Volume
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Débit Total
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Impulsions
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Statut
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {historique.historique.consommation_eau.map((debit, index) => (
                        <tr key={index} className="hover:bg-gray-50 transition duration-150">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {formatDate(debit.timestamp)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <span className="text-2xl mr-2">💧</span>
                              <span className="text-lg font-semibold text-blue-600">
                                {debit.volume_litres}L
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {debit.debit_total} L/min
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {debit.impulsions}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {hasFuite(debit) ? (
                              <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                🚨 Fuite détectée
                              </span>
                            ) : (
                              <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                Normal
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Message si pas de données */}
              {hasNoData(activeTab) && (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">
                    {activeTab === 'etats' ? '📊' : activeTab === 'temperature' ? '🌡️' : '💧'}
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    {activeTab === 'etats' && 'Aucun état enregistré'}
                    {activeTab === 'temperature' && 'Aucune donnée de température'}
                    {activeTab === 'consommation' && 'Aucune donnée de consommation'}
                  </h3>
                  <p className="text-gray-500">
                    {activeTab === 'etats' && 'Aucun état de machine trouvé pour cette période.'}
                    {activeTab === 'temperature' && 'Aucune mesure de température trouvée pour cette période.'}
                    {activeTab === 'consommation' && 'Aucune mesure de consommation d\'eau trouvée pour cette période.'}
                  </p>
                </div>
              )}

              {/* Pagination */}
              {activeTab === 'etats' && historique.pagination.pages > 1 && (
                <div className="px-6 py-4 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-700">
                      Page {historique.pagination.page} sur {historique.pagination.pages} • 
                      Total: {historique.pagination.total} enregistrements
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                      >
                        Précédent
                      </button>
                      <button
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, historique.pagination.pages))}
                        disabled={currentPage === historique.pagination.pages}
                        className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                      >
                        Suivant
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Styles CSS pour les badges */}
      <style>{`
        .machine-badge {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .badge-active {
          background-color: #d1fae5;
          color: #065f46;
          border: 1px solid #a7f3d0;
        }

        .badge-inactive {
          background-color: #f3f4f6;
          color: #374151;
          border: 1px solid #d1d5db;
        }

        .badge-warning {
          background-color: #fef3c7;
          color: #92400e;
          border: 1px solid #fcd34d;
        }

        .badge-critique {
          background-color: #fee2e2;
          color: #991b1b;
          border: 1px solid #fca5a5;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
      `}</style>
    </>
  );
};

export default MachineHistoryPage;