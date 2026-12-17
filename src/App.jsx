
import { useState } from "react";

export default function App() {
  //return <TaskList />;
   //creamos el contador con useState
    const [contador, setContador] = useState(0);
    const valMax = 10;
    const valMin = 0;

    //variable almacena arrow
    const manIncremento = () => {
        setContador((prev) => (prev < valMax ? prev + 1 : prev));
    };

    const manDecremento = () => {
        setContador((prev) => (prev > valMin ? prev - 1 : prev));
    };
    //retornamos ui
    return(
        <div>
            <h1>Contador: {contador}</h1>
            <button onClick={manDecremento} disabled={contador <= valMin}>Bajar</button>
            <button onClick={manIncremento} disabled={contador >= valMax}>Subir</button>
            
        </div>
    );
}
