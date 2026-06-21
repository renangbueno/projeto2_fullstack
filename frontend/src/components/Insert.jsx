import { useForm } from "react-hook-form";
import axios from "axios";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";

export default function Insert() {

    const { token } = useContext(AuthContext);

    const {

        register,

        handleSubmit,

        reset

    } = useForm();

    async function onSubmit(data) {

        try {

            await axios.post(

                "http://localhost:3000/ages",

                data,

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            alert("Registro salvo!");

            reset();

        }

        catch (error) {

            if (error.response) {

                if (error.response.data.errors) {

                    alert(error.response.data.errors[0].msg);

                } else {

                    alert(error.response.data.message);

                }

            }

        }

    }

    return (

        <div>

            <h2>Novo Registro</h2>

            <form onSubmit={handleSubmit(onSubmit)}>

                <input
                    placeholder="Nome"
                    {...register("name", { required: true })}
                />

                <input
                    type="number"
                    placeholder="Idade"
                    {...register("age", { required: true })}
                />

                <input
                    type="number"
                    placeholder="Count"
                    {...register("count", { required: true })}
                />

                <button>

                    Salvar

                </button>

            </form>

        </div>

    );

}