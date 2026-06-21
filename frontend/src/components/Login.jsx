import { useForm } from "react-hook-form";
import axios from "axios";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";

export default function Login() {

    const { login } = useContext(AuthContext);

    const {

        register,

        handleSubmit

    } = useForm();

    async function onSubmit(data) {

        try {

            const response = await axios.post(

                "http://localhost:3000/login",

                data

            );

            login(response.data.token);

            alert("Login realizado!");

        }

        catch (error) {

            if (error.response) {

                alert(error.response.data.message);

            } else {

                alert("Erro ao conectar com o servidor.");

            }

        }

    }

    return (

        <form onSubmit={handleSubmit(onSubmit)}>

            <input

                placeholder="Usuário"

                {...register("username", { required: true })}

            />

            <input

                type="password"

                placeholder="Senha"

                {...register("password", { required: true })}

            />

            <button>

                Entrar

            </button>

        </form>

    );

}