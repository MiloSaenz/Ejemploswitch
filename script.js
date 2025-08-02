
function calcular() {
    let num=Number(document.getElementById("numero").value);
    switch (num) {
        case 0:
            document.getElementById("respuesta").innerHTML="El día es Domingo";
            break;
        case 1:
            document.getElementById("respuesta").innerHTML="El día es Lunes";
            break;
        case 2:
            document.getElementById("respuesta").innerHTML="El día es Martes";
            break;
        case 3:
            document.getElementById("respuesta").innerHTML="El día es Miércoles";
            break;
        case 4:
            document.getElementById("respuesta").innerHTML="El día es Jueves";
            break;
        case 5:
            document.getElementById("respuesta").innerHTML="El día es Viernes";
            break;
        case 6:
            document.getElementById("respuesta").innerHTML="El día es Sábado";
            break;
        default:
            document.getElementById("respuesta").innerHTML="El día no existe";
            break;
    }
}