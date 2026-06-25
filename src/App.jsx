import Calculator from "./components/Calculator";
import { appContainer } from "./styles/appStyles";

function App() {
    return (
        <div className={appContainer}>
            <Calculator />
        </div>
    );
}

export default App;
