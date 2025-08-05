export function obtenerPaginasPermitidas(rol) {
    let arreglo;
    if (rol === 'profesor') {
        arreglo = ['/home','/profesor','/crear','/prohibido']
    }

    if (rol === 'invitado') {
        arreglo = ['/about', '/prohibido']
    }
    return arreglo;
}