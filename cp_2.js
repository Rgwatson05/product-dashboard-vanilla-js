// --------------------------------------------------
// Fetch Products Using .then() and .catch()
// --------------------------------------------------

function fetchProductsThen() {

    fetch("https://www.course-api.com/javascript-store-products")

        .then(response => response.json())

        .then(products => {

            products.forEach(product => {
                console.log(product.fields.name);
            });

        })

        .catch(error => {

            console.log("Fetch Error:", error);

        });

}

// --------------------------------------------------
// Error Handler
// --------------------------------------------------

function handleError(error) {

    console.log("An error occurred:", error.message);

}

// --------------------------------------------------
// Fetch Products Using Async/Await
// --------------------------------------------------

async function fetchProductsAsync() {

    try {

        const response = await fetch("https://www.course-api.com/javascript-store-products");

        const products = await response.json();

        displayProducts(products);

    }

    catch (error) {

        handleError(error);

    }

}

// --------------------------------------------------
// Display Products
// --------------------------------------------------

function displayProducts(products) {

    const container = document.getElementById("product-container");

    // Show only the first five products
    products.slice(0, 5).forEach(product => {

        const card = document.createElement("div");

        card.classList.add("product-card");

        const image = product.fields.image[0].url;
        const name = product.fields.name;
        const price = (product.fields.price / 100).toFixed(2);

        card.innerHTML = `
            <img src="${image}" alt="${name}">
            <h3>${name}</h3>
            <p>$${price}</p>
        `;

        container.appendChild(card);

    });

}

// --------------------------------------------------
// Function Calls
// --------------------------------------------------

fetchProductsThen();
fetchProductsAsync();
