$(document).ready(function() {
    // Cargar usuarios
    function cargarUsuarios() {
        $.get("../api/usuarios.php?accion=leer", function(data) {
            $("#tablaUsuarios").html(data);
        });
    }
    cargarUsuarios();

    // Crear usuario
    $("#formAgregarUsuario").submit(function(e) {
        let password = $("[name='password']").val();
        let confirm_password = $("[name='confirm_password']").val();

        if (password !== confirm_password){
            alert("La contraseña y su confirmacion no coinciden");
            return false
        }


        e.preventDefault();
         $.post("../api/usuarios.php", $(this).serialize(), function(res) {
            if(res === "existe"){
                alert("Correo ya creado");
            }
            $("#modalAgregarUsuario").modal("hide");
            cargarUsuarios();
        });
    });

    // Editar usuario (abrir modal con datos)
    $(document).on("click", ".btnEditar", function() {
        let id = $(this).data("id");
        let nombre = $(this).data("nombre");
        let email = $(this).data("email");
        let edad = $(this).data("edad");

        $("#editId").val(id);
        $("#editNombre").val(nombre);
        $("#editEmail").val(email);
        $("#editEdad").val(edad);

        $("#modalEditar").modal("show");
    });

    // Actualizar usuario
    $("#formEditar").submit(function(e) {
        e.preventDefault();
        $.post("api/editar.php", $(this).serialize(), function() {
            $("#modalEditar").modal("hide");
            cargarUsuarios();
        });
    });

    // Eliminar usuario
    $(document).on("click", ".btnEliminar", function() {
        if (confirm("¿Seguro que deseas eliminar este usuario?")) {
            let id = $(this).data("id");
            $.get("api/eliminar.php?id=" + id, function() {
                cargarUsuarios();
            });
        }
    });
});