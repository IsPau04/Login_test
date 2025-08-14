export function deshabilitar(codigoCliente, usr, pswd) {
    if (codigoCliente === '' || usr === '' || pswd === '') {
        return true;
    }
    return false;
}

export function habilitar(codigoCliente, usr, pswd) {
    if (codigoCliente !== '' && usr !== '' && pswd !== '') {
        return true;
    }
    return false;
}



export function login(codigoCliente, usr, pswd) {
    return { codigoCliente, usr, pswd };
}