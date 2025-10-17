// types/machine.ts
export interface Machine {
  machine_id: number;
  atelier: string;
  état: string;
  cycle_id: string;
  consommation_reelle: number;
  consommation_prevue: number;
  detection_fuite: boolean;
  niveau_alerte?: 'normal' | 'warning' | 'critique';
  timestamp: string;
  temperature_actuelle?: {
    valeur: number;
    unite?: string;
    timestamp: string;
  };
  debit_actuel?: {
    volume_litres: number;
    debit_total?: number;
    timestamp: string;
  };
  dernier_mise_a_jour?: string;
}

export interface DashboardStats {
  timestamp: string;
  resume: {
    total_machines: number;
    machines_actives: number;
    machines_arret: number;
    alertes_actives: number;
  };
  consommation: {
    totale: number;
    impulsions: number;
    mesures: number;
  };
  temperature: {
    moyenne: number;
    min: number;
    max: number;
  };
  etats_machines: any[];
  alertes: Machine[];
}

export interface MachinesResponse {
  success: boolean;
  count: number;
  data: Machine[];
}

export interface DashboardStatsResponse {
  success: boolean;
  data: DashboardStats;
}

export interface AlertesResponse {
  success: boolean;
  count: number;
  data: Machine[];
}