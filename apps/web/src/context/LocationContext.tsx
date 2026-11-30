import React, { createContext, useContext, useState } from 'react';

interface LocationContextType {
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  availableCities: string[];
}

const LocationContext = createContext<LocationContextType>({
  selectedCity: 'Kolkata',
  setSelectedCity: () => {},
  availableCities: ['Kolkata', 'Howrah', 'Salt Lake', 'New Town', 'Ballygunge', 'Alipore'],
});

export const LocationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedCity, setSelectedCity] = useState<string>('Kolkata');
  const availableCities = ['Kolkata', 'Howrah', 'Salt Lake', 'New Town', 'Ballygunge', 'Alipore'];

  return (
    <LocationContext.Provider value={{ selectedCity, setSelectedCity, availableCities }}>
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => useContext(LocationContext);
