<?php
    session_start();
    require_once '../config/conexion.php';
    $accion = $_REQUEST['accion'];

    if($_SESSION['sesion_iniciada'] == 1){
        if($accion == 'leer'){
            $out = [];
            $res = $conn->query("SELECT * FROM usuarios");
            while($row = $res->fetch_assoc()){
                $row['acciones'] = "<button class='btn btn-warning btn-sm btnEditar' data-id='".$row['id']."' data-nombre='".$row['nombre']."' data-email='".$row['email']."' data-edad='".$row['edad']."'>Editar</button> <button class='btn btn-danger btn-sm btnEliminar' data-id='".$row['id']."'>Eliminar</button>";
                $out[] = $row;
            }
            header('Content-Type: application/json; charset=utf-8');
            echo json_encode($out);
            exit;
        }
        if ($accion == 'registrar'){
            $nombre = $_REQUEST['nombre'];
            $email = $_REQUEST['email'];
            $edad = $_REQUEST['edad'];
            $contrasenia = $_REQUEST['contrasenia'];

            $consulta = "SELECT * FROM usuarios WHERE email = '$email'";
            $result = $conn->query($consulta);

            if($result->num_rows > 0){
                echo "existe";
            }else{
                $sql = "INSERT INTO usuarios (nombre, email, edad, password, fecha_creacion) VALUES ('$nombre','$email','$edad', '$contrasenia', NOW())";
                $conn->query($sql);
                echo "exito";
            }
        }
        if ($accion == "editar"){
            $id = $_REQUEST['id'];
            $nombre = $_REQUEST['nombre'];
            $email = $_REQUEST['email'];
            $edad = $_REQUEST['edad'];

            
            $sql = "UPDATE usuarios SET nombre = '$nombre', email='$email', edad = '$edad' WHERE
            id = $id";
            if ($conn->query($sql)){
                echo "exito";
            }else{
                echo "error";
            }
        }

        if ($accion == "eliminar"){
            $id = $_REQUEST['id'];
            $sql = "DELETE FROM usuarios WHERE id=$id";
            $conn->query($sql);
        }
    }
?>