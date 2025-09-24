<?php
session_start();
require_once '../config/conexion.php';
$accion = $_REQUEST['accion'];

if ($_SESSION['sesion_iniciada'] == 1) {
    if ($accion == 'leer') {
        $sql = "SELECT * FROM usuarios";
        $result = $conn->query($sql);

        while ($row = $result->fetch_assoc()) {
            echo "<tr>
                        <td>
                            <button class='btn btn-warning btn-sm btnEditar' 
                                data-id='" . $row['id'] . "' 
                                data-nombre='" . $row['nombre'] . "' 
                                data-email='" . $row['email'] . "' 
                                data-edad='" . $row['edad'] . "'>Editar</button>
                            <button class='btn btn-danger btn-sm btnEliminar' data-id='" . $row['id'] . "'>Eliminar</button>
                        </td>
                        <td>" . $row['id'] . "</td>
                        <td>" . $row['nombre'] . "</td>
                        <td>" . $row['email'] . "</td>
                        <td>" . $row['edad'] . "</td>
                        <td>" . $row['password'] . "</td>
                        <td>" . $row['fecha_creacion'] . "</td>
                        <td>" . $row['ultima_conexion'] . "</td>
                    </tr>";
        }
    }
    if ($accion == 'registrar') {

        $nombre = $_REQUEST['nombre'];
        $email = $_REQUEST['email'];
        $edad = $_REQUEST['edad'];
        $password = $_REQUEST['password'];

        $correo_igual = "SELECT * FROM usuarios WHERE email='$email'";
        $result = $conn->query($correo_igual);
        if ($result->num_rows > 0) {
            echo "existe";
        } else {
            $sql = "INSERT INTO usuarios (nombre, email, edad, password) VALUES ('$nombre','$email','$edad','$password')";
            $conn->query($sql);
        }
    }
}
