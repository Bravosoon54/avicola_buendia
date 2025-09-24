<!-- Modal Agregar -->
<div class="modal fade" id="modalAgregarUsuario" tabindex="-1">
    <div class="modal-dialog">
        <div class="modal-content">
            <form id="formAgregarUsuario">
                <div class="modal-header">
                    <h5 class="modal-title">Agregar Usuario</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <input type="text" name="nombre" class="form-control mb-2" placeholder="Nombre" required>
                    <input type="email" name="email" class="form-control mb-2" placeholder="Email" required>
                    <input type="number" name="edad" class="form-control mb-2" placeholder="Edad" required>
                    <input type="password" name="password" class="form-control mb-2" placeholder="password" required>
                    <input type="password" name="confirm_password" class="form-control mb-2" placeholder="confirmar" required>

                    <input type="hidden" name="accion" value="registrar">
                </input>
                <div class="modal-footer">
                    <button type="submit" class="btn btn-success">Guardar</button>
                </div>
            </form>
        </div>
    </div>
</div>
