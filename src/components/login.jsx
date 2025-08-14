import React, { useState } from 'react';

export default function Login() {
    const [codigoCliente, setCodigoCliente] = useState('');
    const [usr, setUsr] = useState('');
    const [pswd, setPswd] = useState('');

    const isDisabled = !codigoCliente || !usr || !pswd;

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Código Cliente: ${codigoCliente}, Usuario: ${usr}, Contraseña: ${pswd}`);
    };

    return (
        <div className="login-container">
            <div className="login-title">Iniciar sesión</div>
            <form className="login-form" onSubmit={handleSubmit}>
                <label>
                    Código de Cliente:
                    <input
                        type="text"
                        value={codigoCliente}
                        onChange={e => setCodigoCliente(e.target.value)}
                        placeholder="Ingresa tu código"
                    />
                </label>
                <label>
                    usr:
                    <input
                        type="text"
                        value={usr}
                        onChange={e => setUsr(e.target.value)}
                        placeholder="Usuario"
                    />
                </label>
                <label>
                    pswd:
                    <input
                        type="password"
                        value={pswd}
                        onChange={e => setPswd(e.target.value)}
                        placeholder="Contraseña"
                    />
                </label>
                <button type="submit" disabled={isDisabled}>
                    Iniciar sesión
                </button>
            </form>
        </div>
    );
}