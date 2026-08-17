import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [quoteData, setQuoteData] = useState(null);
  const [surveyBooking, setSurveyBooking] = useState(null);
  const [contactMessages, setContactMessages] = useState([]);

  const addContactMessage = (msg) => {
    setContactMessages((prev) => [...prev, msg]);
  };

  return (
    <AppContext.Provider value={{
      quoteData,
      setQuoteData,
      surveyBooking,
      setSurveyBooking,
      contactMessages,
      addContactMessage
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
