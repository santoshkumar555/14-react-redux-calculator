/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [darkMode, setDarkMode] = useState(false);

    return (
        <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
            <div className={darkMode ? "dark" : ""}>{children}</div>
        </ThemeContext.Provider>
    );
};

const useTheme = () => { 
        const theme = useContext(ThemeContext);
        return theme; 
    }; 

export default useTheme;