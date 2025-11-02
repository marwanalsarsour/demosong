const songs = [
    { id: 1, title: "Song 1", artist: "Artist 1", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRO6Myf5CbxKlmfWAFBvTa5TefZrzxmZJgmOA&s" },
    { id: 2, title: "Song 2", artist: "Artist 2", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRO6Myf5CbxKlmfWAFBvTa5TefZrzxmZJgmOA&s" },
    { id: 3, title: "Song 3", artist: "Artist 3", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRO6Myf5CbxKlmfWAFBvTa5TefZrzxmZJgmOA&s" },
];

const container = document.getElementById('songs-container');

songs.forEach(song => {
    const card = document.createElement('div');
    card.classList.add('col-md-4');
    card.innerHTML = `
        <div class="card">
            <img src="${song.cover}" class="card-img-top" alt="${song.title}">
            <div class="card-body">
                <h5 class="card-title">${song.title}</h5>
                <p class="card-text">${song.artist}</p>
                <button class="btn btn-primary">Play</button>
            </div>
        </div>
    `;
    container.appendChild(card);
});
