<template>
    <div class="login-container">
        <div class="login-caja">
            <p type="Cedula">
                <input type="text" v-model="credenciales.cedula">
            </p>
            <p type="Contraseña">
                <input type="text" v-model="credenciales.contrasenia">
            </p>
        </div>
        <button @click="obtenerCredenciales()">Consultar</button>
    </div>
</template>

<script>
import { verificarCredencialesFachada } from "@/clients/ProfesorClient";
export default {
    data() {
        return {
            cdenvio: null,
            credenciales:{
                cedula: null,
                contrasenia: null,
            },
            objpf: null,
            cedula: null,
            contrasenia: null,
            rol: null,
        }
    },
    methods: {
        async obtenerCredenciales() {
            console.log(this.cdenvio);

            this.rol = await verificarCredencialesFachada(this.credenciales);
            console.log('intenta autenticarse ...');
            console.log('Rol encontrado:');
            console.log(this.rol);
            
            if (this.rol === 'profesor' || this.rol === 'invitado') {
                console.log('pasa el primer filtro');              
                    localStorage.setItem('rol', this.rol);
                    localStorage.setItem('auth', "true")
                    console.log('Se auntentico con exito');
                    // console.log(this.rol);
                    this.$router.push("/home")
            }
            console.log('final de la ejecucion');
            
            // console.log(this.rol);



        }
    }

}
</script>

<style>
.login-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
}

.login-caja{
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 10px;
    box-shadow: 2px 5px 1px rgba(0, 0, 0, 0.21);
}

p::before {
    content: attr(type);
    display: flex;
    flex-direction: column;
    text-align: left;
}
</style>