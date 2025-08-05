<template>
    <div class="container-pf">
        <div class="container-form">
            <p type="Nombre">
                <input  type="text" v-model="profeLocal.nombre" disabled>
            </p>
            <p type="Apellido">
                <input  type="text" v-model="profeLocal.apellido">
            </p>
            <p type="Cedula">
                <input  type="text" v-model="profeLocal.cedula">
            </p>
            <p type="Fecha de Nacimiento">
                <input  type="text" v-model="profeLocal.fechaNaciemiento">
            </p>
        </div>
    </div>
</template>

<script>
export default {
    props:{
        profeDesdePadre:{
            type:Object,
            required:true
        }
    },
    data() {
        return {
            profeLocal: {
                cedula: null,
                nombre: null,
                apellido: null,
                fechaNaciemiento: null
            },
            profesoresLocal:null,
        }
    },
    methods:{
        rellenarDatos(){

        }
    },
    watch:{
        profeDesdePadre(nuevoValor,viejoValor){
            this.profeLocal =  nuevoValor;
        }
    }

}
</script>

<style scoped>
.container-pf {
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #f9f9f9;
    padding: 0px;
}

.container-form{
    width: 350px;
    height: 80%;
    display: flex;
    flex-direction: column;
    box-shadow: 0px 4px 10px 1px rgba(0, 0, 0, 0.146);
    padding: 20px;
    border-radius: 10px;
    gap: 10px 0px; 
}

p[type]{
    display: flex;
    flex-direction: column;
    color: #1a3045;
    font-size: 14px;
    font-weight: 600;
}

p::before{
    text-align: left;
    content: attr(type);
}

input{
    /* height: 20px; */
    margin-top: 3px;
    /* outline: none; */
    padding: 5px;
    border: 1px solid rgba(0, 0, 0, 0.314);
    border-radius: 7px;
    transition: border 0.3s, box-shadow 0.3s;
    font-size: 15px;
    /* border-style: ridge; */
}

input:focus{
    border-color: #2578c6;
    box-shadow: #1a3045;
}



</style>