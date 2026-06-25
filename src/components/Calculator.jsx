import { useDispatch, useSelector } from "react-redux";
import useTheme from "../context/ThemeContext.jsx";

import Display from "./Display";
import Button from "./Button";

import { calculatorButtons } from "../data/calculatorButtons.js";
import {
    getButtonType,
    getButtonText,
    handleButtonClick,
} from "../utils/calculatorButtonLogic";

import {
    calculatorContainer,
    calculatorTitle,
    calculatorGrid,
} from "../styles/calculatorStyles";

const Calculator = () => {
    const dispatch = useDispatch();

    // Redux State
    const input = useSelector((state) => state.calculator.input);
    const result = useSelector((state) => state.calculator.result);

    // Theme From Context
    const { darkMode, setDarkMode } = useTheme();
    const toggleDarkMode = () => setDarkMode((prev) => !prev);

    return (
        <div className={calculatorContainer}>
            <p className={calculatorTitle}>
                <span className="dark:text-white">Calculator</span>
            </p>

            <Display input={input} result={result} />

            <div className={calculatorGrid}>
                {calculatorButtons.map((btn) => (
                    <Button
                        key={btn.id}
                        type={getButtonType(btn)}
                        text={getButtonText(btn, darkMode)}
                        onClick={() => handleButtonClick(btn, dispatch, toggleDarkMode)}
                    />
                ))}
            </div>
        </div>
    );
};

export default Calculator;
