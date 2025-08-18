const photoGrid = document.querySelector('.photo-grid-container');
const photoDateElement = document.querySelector('.photo-date');

const imageUrls = [
    '../assets/imagens/1.png',
];

function addPhoto(imageUrl) {
    const photoItem = document.createElement('div');
    photoItem.classList.add('photo-item');
    
    const img = document.createElement('img');
    img.src = imageUrl;
    img.alt = 'Foto';
    
    photoItem.appendChild(img);
    photoGrid.appendChild(photoItem);
}

imageUrls.forEach(url => {
    addPhoto(url);
});

const now = new Date();
const options = { month: 'short', day: 'numeric', year: 'numeric' };
const formattedDate = now.toLocaleDateString('pt-BR', options);

const photoCount = imageUrls.length;
photoDateElement.textContent = `${formattedDate}`;