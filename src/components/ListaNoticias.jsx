import TarjetaNoticia from "./TarjetaNoticia";
import { useState, useEffect } from "react";


function ListaNoticias() {

    const [noticias, setNoticias] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then((response) => response.json())
            .then((data) => {
                setNoticias(data.slice(0, 12));
            })
            .catch((error) => console.error("Error:", error));
    }, []);

    return (
        <div className="grid-noticias">
            {noticias.map((noticia) => (
                <TarjetaNoticia
                    key={noticia.id}
                    info={noticia}
                />
            ))}
        </div>
    );
}

export default ListaNoticias;