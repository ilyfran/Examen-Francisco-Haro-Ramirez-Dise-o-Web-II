const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const fileInput = document.getElementById("archivo");
const contenidoTexto = document.getElementById("contenidoTexto");

fileInput.addEventListener("change", function(){

    const archivo = fileInput.files[0];

    if(archivo){

        const lector = new FileReader();

        lector.onload = function(e){

            const texto = e.target.result;

            // Mostrar todo en consola
            console.log("Email:", emailInput.value);
            console.log("Password:", passwordInput.value);
            console.log("Contenido del archivo:");
            console.log(texto);

            // Mostrar contenido en la página
            contenidoTexto.textContent = texto;
        };

        lector.readAsText(archivo);
    }

});