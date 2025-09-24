$(document).ready(function(){
    $("#formIngresar").submit(function(e) {
        e.preventDefault();
        $.post("api/iniciar_sesion.php", $(this).serialize(), function(res) {
           if(res === "ok"){
                window.location.href = "pages/inicio.php";
           }else{
                alert("Usuario o contraseña incorrectos!!");
           }
        });
    });
});