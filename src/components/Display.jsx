import { displayContainer, displayResult, displayInput } from "../styles/displayStyles";

const Display = ({ input, result }) => {
    return (
        <div className={displayContainer}>
            <div className={displayResult}>
                {result}
            </div>

            <div className={displayInput}>
                {input || "0"}
            </div>
        </div>
    );
};

export default Display;
