// services / transport.ts


import { api } from './api';

export const assignBusRoute = (data: {
  start_point: string;
  end_point: string;
  bus_numbers: string[];
}) => {
  return api.post('/transport/assign-bus-route/', data);
};
export const getBusesByRoute = (start: string, end: string) =>
  api.get(`/transport/buses-by-route/?start_point=${start}&end_point=${end}`);



export const getConductorBuses = () =>
  api.get('/transport/conductor/buses/');

export const getBusRouteStops = (busId: number) =>
  api.get(`/transport/conductor/bus/${busId}/route/`);

export const generateTicket = (data: any) =>
  api.post('/journeys/conductor/ticket/', data);