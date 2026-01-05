
import { ServiceType } from './types';

export const OPENING_HOUR = 7;
export const CLOSING_HOUR = 19;
export const PRICE_SINGLE = 35;
export const PRICE_COMBO = 60;

export const SERVICES = [
  { 
    id: ServiceType.HANDS, 
    label: 'Mãos', 
    price: PRICE_SINGLE, 
    slotsNeeded: 1,
    description: 'Manicure completa com esmaltação.' 
  },
  { 
    id: ServiceType.FEET, 
    label: 'Pés', 
    price: PRICE_SINGLE, 
    slotsNeeded: 1,
    description: 'Pedicure completa com esmaltação.' 
  },
  { 
    id: ServiceType.BOTH, 
    label: 'Mãos e Pés', 
    price: PRICE_COMBO, 
    slotsNeeded: 2,
    description: 'Combo especial: Manicure e Pedicure (2 horários).' 
  },
];

export const DAYS_OF_WEEK = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
export const MONTHS = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
