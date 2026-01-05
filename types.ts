
export enum ServiceType {
  HANDS = 'Mãos',
  FEET = 'Pés',
  BOTH = 'Mãos e Pés'
}

export interface Appointment {
  id: string;
  date: string;
  time: string;
  service: ServiceType;
  clientName: string;
  totalPrice: number;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface DaySchedule {
  date: string;
  slots: TimeSlot[];
}
