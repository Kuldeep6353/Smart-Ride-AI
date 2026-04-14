export interface Driver {
  id: number;
  name: string;
  vehicle: string;
  rating: number;
  lat: number;
  lng: number;
  eta: number;
  distance: number;
  fare: number;
  fuelCost: number;
  available: boolean;
}

export interface RideOffer {
  distance: number;
  fare: number;
  fuelCost: number;
  profit: number;
  pickupArea: string;
  dropArea: string;
  passengerName: string;
}

export const NEARBY_DRIVERS: Driver[] = [
  {
    id: 1,
    name: "Ramesh Kumar",
    vehicle: "Auto Rickshaw",
    rating: 4.8,
    lat: 28.6148,
    lng: 77.2095,
    eta: 3,
    distance: 1.2,
    fare: 85,
    fuelCost: 25,
    available: true,
  },
  {
    id: 2,
    name: "Suresh Yadav",
    vehicle: "E-Rickshaw",
    rating: 4.6,
    lat: 28.618,
    lng: 77.2122,
    eta: 5,
    distance: 2.1,
    fare: 60,
    fuelCost: 10,
    available: true,
  },
  {
    id: 3,
    name: "Manoj Tiwari",
    vehicle: "Auto Rickshaw",
    rating: 4.9,
    lat: 28.6112,
    lng: 77.207,
    eta: 7,
    distance: 2.8,
    fare: 110,
    fuelCost: 30,
    available: true,
  },
  {
    id: 4,
    name: "Dinesh Sharma",
    vehicle: "Cab",
    rating: 4.5,
    lat: 28.617,
    lng: 77.2055,
    eta: 4,
    distance: 1.8,
    fare: 145,
    fuelCost: 40,
    available: true,
  },
  {
    id: 5,
    name: "Raju Singh",
    vehicle: "E-Rickshaw",
    rating: 4.7,
    lat: 28.6135,
    lng: 77.214,
    eta: 6,
    distance: 2.4,
    fare: 70,
    fuelCost: 12,
    available: true,
  },
];

export const CHEAPEST_TIME = {
  time: "6:30 PM",
  fare: 55,
  reason: "Kam traffic hone ki wajah se",
};

export const DRIVER_RIDE_OFFER: RideOffer = {
  distance: 8.5,
  fare: 220,
  fuelCost: 68,
  profit: 152,
  pickupArea: "Karol Bagh",
  dropArea: "Connaught Place",
  passengerName: "Priya Mehta",
};

export const USER_LOCATION = {
  lat: 28.6149,
  lng: 77.2085,
  name: "Aapki location",
};

export const PICKUP_LOCATION = {
  lat: 28.6448,
  lng: 77.1906,
  name: "Karol Bagh",
};

export const DROPOFF_LOCATION = {
  lat: 28.6315,
  lng: 77.2167,
  name: "Connaught Place",
};

export const DRIVER_LOCATION = {
  lat: 28.6148,
  lng: 77.2085,
};
