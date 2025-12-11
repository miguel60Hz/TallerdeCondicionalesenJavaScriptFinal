function mayor_edad(){

    var edad= document.getElementById('edad').value;

if (edad < 17 ){

    document.getElementById('area').value-"acceso denegado";
}else if(edad <18) {

    document.getElementById('area').value-"puedes ingresar al sistema";
}
}