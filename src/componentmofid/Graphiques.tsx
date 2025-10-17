// components/AllMachinesPage.tsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from "react-router-dom";
import { UserDataContext } from '../App';
import { useContext } from 'react';
import { Machine } from '../types/machine';

interface AllMachinesResponse {
    success: boolean;
    timestamp: string;
    count: number;
    data: Machine[];
}

const AllMachinesPage = () => {
    const userData = useContext(UserDataContext);
    const navigate = useNavigate();
    const accessToken = localStorage.getItem('accessToken');
    
    const config = {
        headers: {
            'Authorization': accessToken,
        }
    };

    const [machines, setMachines] = useState<Machine[]>([]);
    const [filteredMachines, setFilteredMachines] = useState<Machine[]>([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedEtat, setSelectedEtat] = useState('tous');

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    // Charger toutes les machines
    const loadAllMachines = async () => {
        try {
            setLoading(true);
            
            const response = await axios.get<AllMachinesResponse>(
                "http://localhost:2000/api/machines/all", 
                config
            );
            
            if (response.data.success) {
                setMachines(response.data.data);
                setFilteredMachines(response.data.data);
            }
        } catch (error: any) {
            if (error.response?.data?.msg === "Invalid Authentication") {
                localStorage.removeItem('accessToken');
                navigate("/");
            } else {
                console.log('Erreur détaillée:', error);
                toast.error("Erreur lors du chargement des machines");
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadAllMachines();
        // Mettre à jour toutes les 30 secondes
        const interval = setInterval(loadAllMachines, 30000);
        return () => clearInterval(interval);
    }, []);

    // Filtrer les machines
    useEffect(() => {
        let filtered = machines;
        
        // Filtre par recherche
        if (searchTerm) {
            filtered = filtered.filter(machine =>
                String(machine.machine_id).includes(searchTerm) ||
                machine.atelier.toLowerCase().includes(searchTerm.toLowerCase()) ||
                machine.état.toLowerCase().includes(searchTerm.toLowerCase()) ||
                machine.cycle_id.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        
        // Filtre par état
        if (selectedEtat !== 'tous') {
            filtered = filtered.filter(machine => 
                machine.état.toLowerCase() === selectedEtat.toLowerCase()
            );
        }
        
        setFilteredMachines(filtered);
        setCurrentPage(1); // Reset à la première page après filtrage
    }, [searchTerm, selectedEtat, machines]);

    // Pagination
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentMachines = filteredMachines.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredMachines.length / itemsPerPage);

    // Navigation
    const viewMachineDetails = (machineId: number) => {
        navigate(`/historique/machine/${machineId}`);
    };

    const viewActiveMachines = () => {
        navigate("/machines");
    };

    // Formater la date
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleString('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    // Obtenir la classe CSS pour le badge d'état
    const getBadgeClass = (machine: Machine) => {
        if (machine.detection_fuite) return 'badge-critique';
        if (machine.niveau_alerte === 'warning') return 'badge-warning';
        if (machine.niveau_alerte === 'critique') return 'badge-critique';
        if (machine.état === 'en_marche' || machine.état === 'en marche') return 'badge-active';
        return 'badge-inactive';
    };

    // Obtenir le texte du badge
    const getBadgeText = (machine: Machine) => {
        if (machine.detection_fuite) return 'FUITE';
        if (machine.niveau_alerte === 'warning') return 'ALERTE';
        if (machine.niveau_alerte === 'critique') return 'CRITIQUE';
        return machine.état.toUpperCase();
    };

    // Statistiques
    const stats = {
        total: machines.length,
        actives: machines.filter(m => m.état === 'en_marche' || m.état === 'en marche').length,
        arret: machines.filter(m => m.état === 'arrêt').length,
        alertes: machines.filter(m => m.detection_fuite || m.niveau_alerte).length
    };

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
                                    <h1 className="text-3xl font-bold mb-2">🏭 Toutes les Machines</h1>
                                    <p className="text-blue-100 text-lg">
                                        {stats.total} machines au total • {stats.actives} actives • {stats.alertes} alertes
                                    </p>
                                </div>
                                <div className="flex flex-wrap gap-4">
                                    <button 
                                        onClick={viewActiveMachines}
                                        className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition duration-200 flex items-center"
                                    >
                                        ⚡ Machines Actives
                                    </button>
                                    <button 
                                        onClick={() => navigate("/dashboard")}
                                        className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition duration-200 flex items-center"
                                    >
                                        📊 Dashboard
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Cartes de statistiques */}
                    <div className="container mx-auto px-4 -mt-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
                                <div className="flex items-center">
                                    <div className="p-3 bg-blue-100 rounded-lg">
                                        <span className="text-2xl">🏭</span>
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="text-sm font-medium text-gray-500">Total Machines</h3>
                                        <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
                                <div className="flex items-center">
                                    <div className="p-3 bg-green-100 rounded-lg">
                                        <span className="text-2xl">⚡</span>
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="text-sm font-medium text-gray-500">Machines Actives</h3>
                                        <p className="text-2xl font-bold text-gray-900">{stats.actives}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
                                <div className="flex items-center">
                                    <div className="p-3 bg-red-100 rounded-lg">
                                        <span className="text-2xl">🛑</span>
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="text-sm font-medium text-gray-500">Machines Arrêt</h3>
                                        <p className="text-2xl font-bold text-gray-900">{stats.arret}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
                                <div className="flex items-center">
                                    <div className="p-3 bg-orange-100 rounded-lg">
                                        <span className="text-2xl">🚨</span>
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="text-sm font-medium text-gray-500">Alertes</h3>
                                        <p className="text-2xl font-bold text-gray-900" style={{ color: stats.alertes > 0 ? '#e74c3c' : '#27ae60' }}>
                                            {stats.alertes}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tableau des machines */}
                    <div className="container mx-auto px-4">
                        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                            {/* En-tête du tableau */}
                            <div className="px-6 py-4 border-b border-gray-200">
                                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
                                    <div className="mb-4 lg:mb-0">
                                        <h2 className="text-xl font-bold text-gray-800">Inventaire des Machines</h2>
                                        <p className="text-gray-600">
                                            {filteredMachines.length} machine(s) trouvée(s)
                                        </p>
                                    </div>
                                    <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                                        <div className="relative">
                                            <input
                                                type="text"
                                                placeholder="Rechercher par ID, atelier, état..."
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full lg:w-80"
                                            />
                                            <span className="absolute right-3 top-2 text-gray-400">🔍</span>
                                        </div>
                                        <select
                                            value={selectedEtat}
                                            onChange={(e) => setSelectedEtat(e.target.value)}
                                            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        >
                                            <option value="tous">Tous les états</option>
                                            <option value="en_marche">En marche</option>
                                            <option value="arrêt">Arrêt</option>
                                            <option value="maintenance">Maintenance</option>
                                        </select>
                                        <button 
                                            onClick={loadAllMachines}
                                            disabled={loading}
                                            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition duration-200 flex items-center justify-center disabled:opacity-50"
                                        >
                                            {loading ? (
                                                <>
                                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                                    Chargement...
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

                            {/* Corps du tableau */}
                            <div className="overflow-x-auto">
                                {loading && filteredMachines.length === 0 ? (
                                    <div className="text-center py-12">
                                        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                                        <p className="mt-2 text-gray-600">Chargement des données machines...</p>
                                    </div>
                                ) : currentMachines.length === 0 ? (
                                    <div className="text-center py-12">
                                        <p className="text-gray-500 text-lg">Aucune machine trouvée</p>
                                        <p className="text-gray-400 mt-2">
                                            {searchTerm || selectedEtat !== 'tous' 
                                                ? 'Essayez de modifier vos critères de recherche' 
                                                : 'Aucune machine dans la base de données'}
                                        </p>
                                    </div>
                                ) : (
                                    <table className="w-full">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Machine
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    État
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Capteurs
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Consommation
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Dernière MAJ
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Actions
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {currentMachines.map((machine) => (
                                                <tr 
                                                    key={machine.machine_id} 
                                                    className="hover:bg-gray-50 transition duration-150"
                                                >
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <div className="flex items-center">
                                                            <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                                                <span className="text-blue-600 font-bold">#{machine.machine_id}</span>
                                                            </div>
                                                            <div className="ml-4">
                                                                <div className="text-sm font-medium text-gray-900">
                                                                    Machine {machine.machine_id}
                                                                </div>
                                                                <div className="text-sm text-gray-500">
                                                                    {machine.atelier}
                                                                </div>
                                                                <div className="text-xs text-gray-400">
                                                                    Cycle: {machine.cycle_id}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <span className={`machine-badge ${getBadgeClass(machine)}`}>
                                                            {getBadgeText(machine)}
                                                        </span>
                                                        {machine.detection_fuite && (
                                                            <div className="mt-1 text-xs text-red-600 font-semibold">
                                                                🚨 Fuite détectée
                                                            </div>
                                                        )}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <div className="text-sm text-gray-900">
                                                            {machine.temperature_actuelle ? (
                                                                <div className="flex items-center">
                                                                    🌡️ {machine.temperature_actuelle.valeur}°C
                                                                </div>
                                                            ) : (
                                                                <div className="text-gray-400">N/A</div>
                                                            )}
                                                        </div>
                                                        <div className="text-sm text-gray-500">
                                                            {machine.debit_actuel ? (
                                                                <div className="flex items-center">
                                                                    💧 {machine.debit_actuel.volume_litres}L
                                                                </div>
                                                            ) : (
                                                                <div className="text-gray-400">N/A</div>
                                                            )}
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <div className="text-sm font-semibold text-green-600">
                                                            {machine.consommation_reelle}L
                                                        </div>
                                                        {machine.consommation_prevue && (
                                                            <div className="text-xs text-gray-500">
                                                                prévu: {machine.consommation_prevue}L
                                                            </div>
                                                        )}
                                                        {machine.consommation_reelle > (machine.consommation_prevue || 0) && (
                                                            <div className="text-xs text-red-600 font-semibold">
                                                                ⚠️ Dépassement
                                                            </div>
                                                        )}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                        {formatDate(machine.timestamp)}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                        <button
                                                            onClick={() => viewMachineDetails(machine.machine_id)}
                                                            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm transition duration-200"
                                                        >
                                                            Historique
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )}
                            </div>

                            {/* Pagination */}
                            {filteredMachines.length > 0 && (
                                <div className="px-6 py-4 border-t border-gray-200">
                                    <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                                        <div className="text-sm text-gray-700">
                                            Affichage de <span className="font-semibold">{currentMachines.length}</span> machine(s) sur{' '}
                                            <span className="font-semibold">{filteredMachines.length}</span>
                                        </div>
                                        
                                        <div className="flex items-center space-x-4">
                                            <div className="flex space-x-2">
                                                <button
                                                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                                    disabled={currentPage === 1}
                                                    className="px-3 py-1 rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                                                >
                                                    Précédent
                                                </button>
                                                
                                                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                                    let pageNum;
                                                    if (totalPages <= 5) {
                                                        pageNum = i + 1;
                                                    } else if (currentPage <= 3) {
                                                        pageNum = i + 1;
                                                    } else if (currentPage >= totalPages - 2) {
                                                        pageNum = totalPages - 4 + i;
                                                    } else {
                                                        pageNum = currentPage - 2 + i;
                                                    }
                                                    
                                                    return (
                                                        <button
                                                            key={pageNum}
                                                            onClick={() => setCurrentPage(pageNum)}
                                                            className={`px-3 py-1 rounded-lg border ${
                                                                currentPage === pageNum
                                                                    ? 'bg-blue-500 text-white border-blue-500'
                                                                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                                            }`}
                                                        >
                                                            {pageNum}
                                                        </button>
                                                    );
                                                })}
                                                
                                                <button
                                                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                                    disabled={currentPage === totalPages}
                                                    className="px-3 py-1 rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                                                >
                                                    Suivant
                                                </button>
                                            </div>

                                            <select 
                                                className="border border-gray-300 rounded-lg px-3 py-1 text-sm"
                                                value={itemsPerPage}
                                                onChange={(e) => setItemsPerPage(Number(e.target.value))}
                                            >
                                                <option value={10}>10 / page</option>
                                                <option value={25}>25 / page</option>
                                                <option value={50}>50 / page</option>
                                                <option value={100}>100 / page</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default AllMachinesPage;