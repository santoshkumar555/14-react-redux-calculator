import { buttonBase, buttonStyles } from "../styles/buttonStyles";

const Button = ({ text, onClick, type = "normal" }) => {
    return (
        <button
            onClick={onClick}
            className={`${buttonBase} ${buttonStyles[type]}`}
        >
            {text}
        </button>
    );
};

export default Button;
