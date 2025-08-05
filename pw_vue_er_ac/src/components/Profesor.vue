    <template>
        <div class="container-profesor">
            <button @click="obtenerProfesores()">Consultar</button>
            <div class="container-tabla">
                <table border="1">
                    <thead>
                        <tr>
                            <th>Cédula</th>
                            <th>Nombre</th>
                            <th>Acción</th>
                            <th>Acción</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="profesor in profesoresLocal" :key="profesor.cedula">
                            <td>{{ profesor.cedula }}</td>
                            <td>{{ profesor.nombre }}</td>
                            <td>
                                <button @click="comunicarPadre(profesor)">
                                    Ver
                                </button>
                            </td>
                            <td>
                                <button @click="borrarProfesor(profesor.cedula)">Eliminar</button>
                            </td>
                        </tr>

                    </tbody>
                </table>
            </div>
        </div>
    </template>

<script>

import { consultarProfesoresFachada, borrarProfesorPorCedulaFachada } from "@/clients/ProfesorClient";
export default {
    props: {
        accionLimpiar: {
            type: Function,
            required: true
        }
    },

    data() {
        return {
            profeLocal: {
                cedula: null,
                nombre: null,
                apellido: null,
                nacimiento: null
            },
            profesoresLocal: [],
        }
    },
    methods: {
        async obtenerProfesores() {
            this.profesoresLocal = await consultarProfesoresFachada();
            console.log(this.profesoresLocal);
            console.log('se ejecuta obtenerProfesores');

        },
        async borrarProfesor(cedula) {
            console.log('valor a borrar');
            console.log(cedula);
            await borrarProfesorPorCedulaFachada(cedula);
            console.log('borrado');
            setTimeout(async () => {
                await this.obtenerProfesores();
            }, 100);
            this.comunicarPadre(this.profeLocal);
        },
        comunicarPadre(obprofesor) {
            console.log(obprofesor);
            this.$emit('accion', obprofesor)
        }

    },
    watch: {
        profesoresLocal(nuevoValor, viejoValor) {

        }
    }

}
</script>
<style>
.container-profesor {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: #fff;
    gap: 10px;
    width: 100%;

}

.container-tabla {

    display: flex;
    border: 10px;
    padding: 10px 10px;
    align-items: center;
    justify-content: center;
    width: 55%;
    
}

.container-tabla th,
td {
    padding: 7px 15px;
 
}

table {
    border-collapse: collapse;
    border-radius: 10px;
    border: 1px solid black;
    /* overflow: hidden; */
}

th {
    background: #2980b9;
    color: #fff;
}

th:hover{
    background: #246fa1;
}

button{
    padding: 5px 18px;
    background: #566fad84;
    color: #fff;
    border: none;
    cursor: pointer;
    border-radius: 4px;
    font-size: 15px;
}

button:hover{
    background: #3053ad84;
}

button:active{
    /* padding: 7px 10px; */
    background: #1c44a9b0;
    color: #fff;
    /* font-size: 75%; */
}


</style>