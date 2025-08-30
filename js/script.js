
//Reordenar contenido (vertical o en horizontal)
document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.getElementById('toggle-view-btn');
    const cityContainer = document.getElementById('cities');

    toggleButton.addEventListener('click', () => {
        cityContainer.classList.toggle('column-view');

        if (cityContainer.classList.contains('column-view')) {
            toggleButton.textContent = 'Ver en horizontal';
        } else {
            toggleButton.textContent = 'Ver en vertical';
        }
    });
});

//Cambiar titulo

document.addEventListener('DOMContentLoaded', () => {
    const changeTitleButton = document.getElementById('change-title-btn');
    const pageTitle = document.getElementById('page-title');

    changeTitleButton.addEventListener('click', () => {
        pageTitle.textContent = 'HTML & CSS: Curso práctico avanzado';
    });
});

//Cambiar colores de h2 y p en contenido

document.addEventListener('DOMContentLoaded', () => {
    const changeColorsBtn = document.getElementById('change-colors-btn');

    const cityContainer = document.getElementById('cities');

    changeColorsBtn.addEventListener('click', () => {
        cityContainer.classList.toggle('alt-mode');
    });
});

//Agregar de imagenes

document.addEventListener('DOMContentLoaded', () => {
    const addImageButton = document.getElementById('add-image-btn');
    const footerImageContainer = document.getElementById('footer-image-container');

    const imageUrl = 'https://2.bp.blogspot.com/-9JiPFc3n9Hw/U_ekBAgaiMI/AAAAAAACR5c/qa8cABmAnUM/s1600/arbol%2Bsolitario%2Ben%2Blos%2Bverdes%2Bprados.jpg'; 

    
    addImageButton.addEventListener('click', () => {
        
        if (footerImageContainer.querySelector('img')) {
            alert('Ya hay una imagen en el footer.');
            return; 
        }

        const imgElement = document.createElement('img'); 
        imgElement.src = imageUrl; 
        imgElement.alt = 'Imagen descriptiva en el footer'; 

        footerImageContainer.appendChild(imgElement);
    });
});