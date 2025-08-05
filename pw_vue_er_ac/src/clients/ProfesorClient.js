    import axios from "axios";

    const consultarProfesores = async() => {
        const respuesta = axios.get(`http://localhost:8081/api/matricula/v1/profesores`)
        .then(res=>res.data);
        return respuesta;
    }


    export const consultarProfesoresFachada = async() => {
        return await consultarProfesores();
    }

    const consultarProfesoresPorCedula = async(cedula) => {
        const respuesta = axios.get(`http://localhost:8081/api/matricula/v1/profesores/${cedula}`)
        .then(res=>res.data);
        return respuesta;
    }
    export const consultarProfesoresPorCedulaFachada = async(cedula) => {
        return await consultarProfesoresPorCedula(cedula);
    }

    const guardarProfesor = async(body) => {
        axios.post(`http://localhost:8081/api/matricula/v1/profesores`,body)
        .then(res=>res.data);
    }

    export const guardarProfesorFachada = async(body) => {
        await guardarProfesor(body) 
    }

    const verificarCredenciales = async(body) => {
        const respuesta = axios.post(`http://localhost:8081/api/matricula/v1/profesores/verificar`,body)
        .then(res=>res.data);
        return respuesta;
    }

    export const verificarCredencialesFachada = async(body) => {
        return await verificarCredenciales(body);
    }


    const borrarProfesorPorCedula = async(cedula) => {
        axios.delete(`http://localhost:8081/api/matricula/v1/profesores/${cedula}`)
        .then(res=>res.data);
    }

    export const borrarProfesorPorCedulaFachada = async(cedula) => {
        await borrarProfesorPorCedula(cedula);
    }

