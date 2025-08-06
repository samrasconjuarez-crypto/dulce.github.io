function enviarComentario() {
    // Obtener referencias a los campos de usuario y comentario
    var usuarioInput = document.getElementById("usuario");
    var comentarioInput = document.getElementById("comentario");

    // Obtener los valores de los campos
    var usuario = usuarioInput.value;
    var comentario = comentarioInput.value;

    // Validar que se haya ingresado un usuario y un comentario
    if (usuario.trim() === "" || comentario.trim() === "") {
        alert("Por favor, completa tanto el usuario como el comentario.");
    } else {
        // Mostrar mensaje de validación
        alert("Comentario enviado con éxito.");

        // Limpiar los valores de los campos
        usuarioInput.value = "";
        comentarioInput.value = "";
    }
}