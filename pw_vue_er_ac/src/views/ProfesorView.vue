<template>
    <Profesor @accion="recibioAccion($event)" :accionLimpiar="enviarInfoHijo" ref="profe-tabla"/>
    <ProfesorFormulario :profeDesdePadre="profesorPadre" />
</template>

<script>
import ProfesorFormulario from "@/components/ProfesorFormulario.vue"
import Profesor from "@/components/Profesor.vue"
export default {
    components: {
        Profesor,
        ProfesorFormulario
    },
    data(){
        return{
            profesorPadre:null
        }
    },
    methods:{
        recibioAccion(profesor){
            this.profesorPadre = profesor;
        },
        enviarInfoHijo(){
            this.profesorPadre = null;

        }
    }

}
</script>

<style>
</style>