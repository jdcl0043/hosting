document.getElementById('raffleForm').addEventListener('submit', function(event) {
 
    event.preventDefault();
    
    // Obtiene los valores de los campos y elimina espacios en blanco
    const name = document.getElementById('name').value.trim();
    const lastname = document.getElementById('lastname').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const birthdate = document.getElementById('birthdate').value.trim();
    const address = document.getElementById('address').value.trim();
    
    // Verifica si algún campo está vacío
    if (name === '' || lastname === '' || email === '' || phone === '' || birthdate === '' || address === '') {
        // Muestra una alerta si faltan campos por rellenar
        alert('No se rellenaron todos los campos');
    } else {
        // Muestra un mensaje de éxito si todos los campos están completos
      
        alert('¡Formulario enviado con éxito! Estás participando en el sorteo.');
    }
});