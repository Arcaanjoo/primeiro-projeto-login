
//lista de usuarios permitidos
const usuariosPermitidos = ["jose","gabriel","alexandre","neto"]

const senhaPadrao = "12345"

function verificarLogin(){
    const usuario = document.getElementById('usuario').value;
    const senha = document.getElementById('senha').value;

    //verifica se os dados estaõ corretos

    if(usuariosPermitidos.includes(usuario) && senha === senhaPadrao){
        alert("login bem-sucedido");
    }else{
        alert("usuario ou senha incorretos!");
    }
}