
const webtoons = [
    {
        name: "Omniscient Readers Viewpoint",
        rank: 1,
        genre: "Fantasy",
        image: "Assets/Omniscient.jpg"
    },
    {
        name: "Be a Bad Boy",
        rank: 2,
        genre: "Drama",
        image: "Assets/Boy.jpg"
    },
    {
        name: "From Junk to King I am a Scavenger",
        rank: 3,
        genre: "Action",
        image: "Assets/Scavenger.jpg"
    },
    {
        name: "Absolute Regression",
        rank: 4,
        genre: "Action",
        image: "Assets/Absolute.jpg"
    },
    {
        name: "Omniscient Readers Viewpoint",
        rank: 1,
        genre: "Fantasy",
        image: "Assets/Omniscient.jpg"
    },
    {
        name: "Be a Bad Boy",
        rank: 2,
        genre: "Drama",
        image: "Assets/Boy.jpg"
    },
    {
        name: "From Junk to King I am a Scavenger",
        rank: 3,
        genre: "Action",
        image: "Assets/Scavenger.jpg"
    },
    {
        name: "Absolute Regression",
        rank: 4,
        genre: "Action",
        image: "Assets/Absolute.jpg"
    }
];

const container = document.getElementById("Images");

const data = webtoons.map((webtoon) => {
    return `
        <div class="card">
            <img src="${webtoon.image}" alt="${webtoon.name}">

            <div class="details">
                <h2>${webtoon.name}</h2>
                <h3>#${webtoon.rank}</h3>
                <p>${webtoon.genre}</p>
            </div>
        </div>
    `;
});

container.innerHTML = data.join("");
