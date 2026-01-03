// services/journey.ts



import { api } from './api';

export const generateJourney = (data: any) =>
  api.post('/journeys/generate/', data);


export const registerTemporaryUser = (data: { full_name: string; age: number; phone_number: string }) =>
  api.post('/journeys/temp-register/', data);