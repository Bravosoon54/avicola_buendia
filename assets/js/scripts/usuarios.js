$(document).ready(function () {
    // Cargar usuarios
    let usuariosTable = $('#tablaUsuarios').DataTable({
    ajax: {
        url: '../api/usuarios.php?accion=leer',
        dataSrc: ''
    },
    columns: [
        { data: 'acciones' },
        { data: 'id' },
        { data: 'nombre' },
        { data: 'email' },
        { data: 'edad' },
        { data: 'fecha_creacion' },
        { data: 'ultima_conexion' }
    ],
        layout: {
        topStart: {
            buttons: ['copy', 'csv', 'excel', 'pdf' , 'print']
        }
    },
    columnDefs: [{ orderable: false, targets: 0 }],
        language: { url: 'https://cdn.datatables.net/plug-ins/2.0.3/i18n/es-ES.json' },
        pageLength: 5,
        lengthMenu: [5, 10, 20, 50]
    });

    // Crear usuario
    $("#formAgregarUsuario").submit(function (e) {
        let contra = $("[name='contrasenia']").val();
        let confirmar = $("[name='confirmacion']").val();

        if (contra !== confirmar) {
            Swal.fire({
                title: "Alerta",
                text: "Las contraseñas no coinciden",
                icon: "warning"
            });
            return false;
        }

        e.preventDefault();
        $.post("../api/usuarios.php", $(this).serialize(), function (res) {
            if (res === "existe") {
                Swal.fire({
                    title: "¡Advertencia!",
                    text: "Este usuario ya existe",
                    icon: "warning"
                });
            } else if (res === "exito") {
                Swal.fire({
                    title: "Muy Bien",
                    text: "El usuario ha sido creado con exito",
                    icon: "success"
                });
                $("#modalAgregarUsuarios").modal("hide");
                usuariosTable.ajax.reload(null, false);
            }
        });
    });

    // Editar usuario (abrir modal con datos)
    $(document).on("click", ".btnEditar", function () {
        let id = $(this).data("id");
        let nombre = $(this).data("nombre");
        let email = $(this).data("email");
        let edad = $(this).data("edad");

        $("#editId").val(id);
        $("#editNombre").val(nombre);
        $("#editEmail").val(email);
        $("#editEdad").val(edad);

        $("#modalEditarUsuarios").modal("show");
    });

    // Actualizar usuario
    $("#formEditarUsuario").submit(function (e) {
        e.preventDefault();
        $.post("../api/usuarios.php", $(this).serialize(), function (res) {
            if (res === "exito") {
                Swal.fire({
                    title: "Modificado con exito",
                    text: "Se modificaron los datos con exito",
                    icon: "success"
                });
                $("#modalEditarUsuarios").modal("hide");
                usuariosTable.ajax.reload(null, false);
            } else if (res === "error") {
                Swal.fire({
                    title: "Error!",
                    text: "Este usuario ya existe",
                    icon: "error"
                });
            }
        });
    });

    // Eliminar usuario
    $(document).on("click", ".btnEliminar", function () {
        const swalWithBootstrapButtons = Swal.mixin({
            customClass: {
                confirmButton: "btn btn-success",
                cancelButton: "btn btn-danger"
            },
            buttonsStyling: false
        });
        swalWithBootstrapButtons.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Si, deseo eliminar!",
            cancelButtonText: "No, cancelar!",
            reverseButtons: true
        }).then((result) => {
            if (result.isConfirmed) {
                let id = $(this).data("id");
                $.get("../api/usuarios.php?accion=eliminar&id=" + id, function () {
                    usuariosTable.ajax.reload(null, false);
                });
                // swalWithBootstrapButtons.fire({
                //     title: "Eliminado!",
                //     text: "Your file has been deleted.",
                //     icon: "success"
                // });
            } else if (
                /* Read more about handling dismissals below */
                result.dismiss === Swal.DismissReason.cancel
            ) {
                swalWithBootstrapButtons.fire({
                    title: "Cancelled",
                    text: "Your imaginary file is safe :)",
                    icon: "error"
                });
            }
        });
        // if (confirm("¿Seguro que deseas eliminar este usuario?")) {
        //     let id = $(this).data("id");
        //     $.get("api/eliminar.php?id=" + id, function () {
        //         usuariosTable.ajax.reload(null, false);
        //     });
        // }
    });
});