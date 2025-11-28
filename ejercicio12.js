//Crear la expresión regular para detectar formato de fecha (dd/mm/yyyy)
function verificarFecha(){
    const fecha=document.getElementById("fecha").value;
    let salida=document.getElementById("salida");
    const verificador=/^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
    if(verificador.test(fecha)){
        salida.innerHTML="si es una fecha valida";
    }
    else{
        salida.innerHTML="no es una fecha valida";
    }
}