import { calculatorActions } from "../redux/slice/calculatorSlice";
import { FaMoon, FaSun } from "react-icons/fa";
import { buttonIcons } from "./buttonIcons";

// Decide button type
export const getButtonType = (btn) => {
    if (btn.value === "theme") return "theme";
    if (btn.type === "operator") return "operator";
    return "normal";
};

// Decide button text
export const getButtonText = (btn, darkMode) => {
    // Theme button
    if (btn.value === "theme") {
        return darkMode ? <FaSun /> : <FaMoon />;
    }

    // Operator icons
    if (btn.icon) {
        return buttonIcons[btn.icon];
    }

    // Numbers / dot
    return btn.value;
};

// Handle click
export const handleButtonClick = (btn, dispatch, toggleDarkMode) => {
    if (btn.value === "theme") {
        toggleDarkMode();
    } else if (btn.value === "AC") {
        dispatch(calculatorActions.clearAll());
    } else if (btn.value === "DEL") {
        dispatch(calculatorActions.deleteLast());
    } else if (btn.value === "=") {
        dispatch(calculatorActions.calculate());
    } else {
        dispatch(calculatorActions.addValue(btn.value));
    }
};
