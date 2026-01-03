//context/ RegisterContext.tsx

import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface RegisterData {
  user_id?: string;

  full_name?: string;
  age?: number;
  gender?: string;
  state?: string;
  address?: string;

  guardian_name?: string;
  relation?: string;

  user_phone?: string;
  parent_phone?: string;
  aadhaar_number?: string; 
  photo?: string; // local image uri
}

interface RegisterContextType {
  data: RegisterData;
  setData: React.Dispatch<React.SetStateAction<RegisterData>>;
}

const RegisterContext = createContext<RegisterContextType | null>(null);

export const RegisterProvider = ({ children }: { children: ReactNode }) => {
  const [data, setData] = useState<RegisterData>({
    gender: 'Female',
    state: 'AP',
  });

  return (
    <RegisterContext.Provider value={{ data, setData }}>
      {children}
    </RegisterContext.Provider>
  );
};

export const useRegister = () => {
  const context = useContext(RegisterContext);
  if (!context) throw new Error('useRegister must be used inside provider');
  return context;
};