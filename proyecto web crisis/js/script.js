let boton = document.getElementById("calcular");

boton.addEventListener("click", calcular);

function calcular(){

    let presupuesto =
    Number(document.getElementById("presupuesto").value);

    let precio =
    Number(document.getElementById("precio").value);

    let cantidad =
    Number(document.getElementById("cantidad").value);

    if(
        presupuesto == "" ||
        precio == "" ||
        cantidad == ""
    ){
        alert("Complete todos los campos");
        return;
    }

    let total = precio * cantidad;

    let saldo = presupuesto - total;

    let mensaje = "";

    if(total <= presupuesto){
        mensaje =
        "La compra cuesta " + total +
        " Bs. Sí alcanza. Saldo: " +
        saldo + " Bs.";
    }
    else{
        mensaje =
        "La compra cuesta " + total +
        " Bs. No alcanza. Faltan " +
        (total - presupuesto) + " Bs.";
    }

    document.getElementById("resultado").textContent =
    mensaje;
}

document.getElementById("limpiar")
.addEventListener("click", limpiar);

function limpiar(){

    document.getElementById("presupuesto").value = "";
    document.getElementById("precio").value = "";
    document.getElementById("cantidad").value = "";

    document.getElementById("resultado").textContent = "";
}