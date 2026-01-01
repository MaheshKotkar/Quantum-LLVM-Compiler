import { useState, createContext, useContext } from 'react';

const CompilerContext = createContext();

export const useCompiler = () => {
  const context = useContext(CompilerContext);
  if (!context) {
    throw new Error('useCompiler must be used within CompilerProvider');
  }
  return context;
};

export const CompilerProvider = ({ children }) => {
  const [compilationResult, setCompilationResult] = useState(null);
  const [isCompiling, setIsCompiling] = useState(false);
  const [error, setError] = useState(null);

  const value = {
    compilationResult,
    setCompilationResult,
    isCompiling,
    setIsCompiling,
    error,
    setError,
  };

  return (
    <CompilerContext.Provider value={value}>
      {children}
    </CompilerContext.Provider>
  );
};
