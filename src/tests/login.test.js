import { deshabilitar, habilitar, login } from '../login';

test('botón deshabilitado al iniciar', () => {
    expect(deshabilitar('', '', '')).toBe(true);

});

test('botón habilitado solo cuando los tres campos están completos', () => {
    expect(habilitar('123', 'usr', 'pswd')).toBe(true);

});

test('al llamar login con los valores correctos, retorna un objeto con esos valores', () => {
    const result = login('123', 'usuario', 'clave');
    expect(result).toEqual({
        codigoCliente: '123',
        usr: 'usuario',
        pswd: 'clave'
    });
});
