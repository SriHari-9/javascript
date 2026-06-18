

const generateButton = async () => {

    let display = document.getElementById('display');

    try {
        const res = await fetch('https://dog.ceo/api/breeds/image/random');
        const data = await res.json();

        display.src = data.message;

    } catch (error) {
        console.log(error.name);
    }
}




//older code without async await

// fetch("https://api.thecatapi.com/v1/images/search")
//     .then((res) => res.json())
//     .then((data) => console.log(data[0].url))
//     .catch((error) => console.log(error.name));