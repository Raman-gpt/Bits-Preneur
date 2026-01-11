import React, { createContext, useState, useContext } from 'react';

const WalletContext = createContext();

export const useWallet = () => useContext(WalletContext);

export const WalletProvider = ({ children }) => {
    const [balance, setBalance] = useState(0); // Initial balance 0

    const addFunds = (amount) => {
        if (amount > 0) {
            setBalance(prev => prev + amount);
            return true;
        }
        return false;
    };

    const deductFunds = (amount) => {
        if (balance >= amount) {
            setBalance(prev => prev - amount);
            return true;
        }
        return false;
    };

    return (
        <WalletContext.Provider value={{ balance, addFunds, deductFunds }}>
            {children}
        </WalletContext.Provider>
    );
};
