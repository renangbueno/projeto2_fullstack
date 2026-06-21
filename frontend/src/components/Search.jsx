import { useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../contexts/AuthContext";

export default function Search() {

    const { token } = useContext(AuthContext);

    const [name, setName] = useState("");

    const [result, setResult] = useState([]);

    async function search() {

        try {

            const response = await axios.get(

                "http://localhost:3000/ages",

                {

                    params: {

                        name

                    },

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            setResult(response.data);

        }

        catch (error) {

            alert("Erro ao realizar busca.");

        }

    }

    return (

        <div>

            <h2>Buscar registros</h2>

            <input

                value={name}

                onChange={(e) => setName(e.target.value)}

                placeholder="Nome"

            />

            <button onClick={search}>

                Buscar

            </button>

            <hr />

            {

                result.map(item => (

                    <div className="card" key={item.id}>

                        <strong>{item.name}</strong>

                        <p>Idade: {item.age}</p>

                        <p>Count: {item.count}</p>

                        <hr />

                    </div>

                ))

            }

        </div>

    );

}