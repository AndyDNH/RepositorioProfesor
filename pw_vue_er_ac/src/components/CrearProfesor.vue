    <template>
        <div class="container-crear">
            <button @click="guardarProfe()">Guardar Profesor</button>
            <div class="container-form">
                <p type="Nombre">
                    <input type="text" name="nombre" id="nombre" v-model="profesor.nombre">
                </p>
                <p type="Apellido">
                    <input type="text" name="apellido" id="apellido" v-model="profesor.apellido">
                </p>
                <p type="Cedula">
                    <input type="number" name="cedula" id="cedula" v-model="profesor.cedula">
                </p>
                <p type="Fecha de Nacimiento">
                    <input type="date" name="nacimiento" id="nacimiento" v-model="profesor.fechaNaciemiento">
                </p>
            </div>
            <h2 v-if="exito">Profesor Creado Correctamente</h2>
            <h2 v-if="error">Error al crear un Profesor</h2>
        </div>
    </template>

    <script>
    import { guardarProfesorFachada } from "@/clients/ProfesorClient";
    export default {
        data() {
            return {
                profesor: {
                    nombre: null,
                    apellido: null,
                    cedula: null,
                    fechaNaciemiento: null
                },
                exito: false,
                error: false
            }
        },
        methods: {
            async guardarProfe() {
                try {
                    if (this.profesor.nombre != null && this.profesor.apellido != null 
                    && this.profesor.cedula != null && this.profesor.fechaNaciemiento != null ) {
                        const profeBody = this.profesor;
                    console.log(profeBody);
                    await guardarProfesorFachada(profeBody);
                    this.exito = true;
                    setTimeout(() => {
                        this.limpiarCampos()
                    }, 2000);
                    }
                } catch (err) {
                    
                    if (err.response.status === 500) {
                        this.error = true;
                    }
                }

            },
            limpiarCampos() {
                this.profesor = {
                    nombre: "",
                    apellido: "",
                    cedula: "",
                    fechaNaciemiento: ""
                }
                this.exito = false,
                    this.error = false
            }
        }

    }
    </script>

    <style scoped>
    .container-crear {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background-color: #f9f9f9;

    }
    .container-form{
        width: 300px;
        height: 350px;
        display: flex;
        flex-direction: column;
        margin: 20px;
        padding: 30px;
        /* border: 1px solid black; */
        /* border-color: rgb(0, 0, 0); */
        box-shadow: 1px 3px 10px rgba(0, 0, 0, 0.1);
        gap: 2px;
    }

    p[type] {
        display: flex;
        flex-direction: column;
        font-size: 15px;
        font-weight: bold;
        color: rgb(9, 12, 96);

    }

    p::before {
        text-align: left;
        content: attr(type);
    }

    input{
        border: 1px solid rgba(0, 0, 0, 0.363);
        border-radius: 7px;
        padding: 7px;
        margin-top: 2px;
        transition: border 0.3s, box-shadow 0.3s;
    }

    input:focus{
        box-shadow: 1px 3px 10px rgba(58, 58, 250, 0.251); 
    }
    </style>