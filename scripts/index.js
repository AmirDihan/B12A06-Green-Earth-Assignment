const allPlantsUrl = "https://openapi.programming-hero.com/api/plants";
let cartTotalPrice = 0;
const cartArray = [];

const manageSpinner = (status) => {
    if(status == true){
        //console.log(true);
        document.getElementById("spinner-container").classList.remove("hidden");
        document.getElementById("card-container").classList.add("hidden");
        // console.log(document.getElementById("spinner-container").classList);
        // console.log(document.getElementById("card-container").classList);
        // console.log("true");
    }
    else{
        // console.log(false);
        // console.log("false");
        document.getElementById("card-container").classList.remove("hidden");
        document.getElementById("spinner-container").classList.add("hidden");
        // console.log(document.getElementById("spinner-container").classList);
        // console.log(document.getElementById("card-container").classList);
    }
}
let loadCategories = () => {
    const categoriesContainer = document.getElementById("catagories-container");
    categoriesContainer.innerHTML = "";
    const element = document.createElement('div');
    element.innerHTML = `<p id="all" class="category p-2 rounded-md hover:bg-[#14532D] hover:text-white">All Tress</p>`;
    categoriesContainer.appendChild(element);
    const url = "https://openapi.programming-hero.com/api/categories";
    fetch(url)
        .then(res => res.json())
        .then(data => {
            const categories = data.categories;
            //console.log(typeof categories, Array.isArray(categories)); object true
            categories.forEach(category => {
                const newElement = document.createElement('div');
                newElement.innerHTML = `<p id="${category.id}" class="category p-2 rounded-md hover:bg-[#14532D] hover:text-white">${category.category_name}</p>`
                //console.log(element);
                categoriesContainer.appendChild(newElement);
            })
        });
}
const loadPlants = (url, id) => {
    manageSpinner(true);
    let cardContainer = document.getElementById("card-container");
    cardContainer.innerHTML = "";
    fetch(url)
        .then(res => res.json())
        .then(data => {
            const plants = data.plants;
            //console.log(typeof plants, Array.isArray(plants)); object true
            plants.forEach(plant => {
                const card = document.createElement('div');
                card.innerHTML =
                    `<div class="card space-y-4 p-4 bg-white shadow-md ">
                        <div>
                            <img class="w-11/12 mx-auto h-[200px]" src="${plant.image}" alt="">
                        </div>
                        <div class="space-y-3">
                            <h5 id="plant-${plant.id}" onclick="openModal(${plant.id})" class="text-xl font-semibold">${plant.name}</h5>
                            <p>${plant.description}</p>
                            <div class="flex justify-between">
                                <span class="category-title text-[#15803D] bg-[#DCFCE7] px-3 py-1 rounded-3xl">${plant.category}</span>
                                <p class="text-xl font-medium">$${plant.price}</p>
                            </div>
                        </div>
                        <button onclick="addToCart('${plant.name}',${plant.price})" class="w-full bg-[#15803D] py-3 rounded-3xl text-white">Add to Cart</button>
                    </div>
                    `
                cardContainer.appendChild(card);
                let categories = document.getElementsByClassName('category');
                // console.log(typeof categories, Array.isArray(categories)); object false
                //console.log(categories);
                for (category of categories) {
                    // console.log(category);
                    category.classList.remove('bg-[#15803D]', 'text-white');
                }
                //category.classList.add('bg-[#15803D]');
                if (id === "all")
                    categories[0].classList.add('bg-[#15803D]', 'text-white');
                else
                    categories[id].classList.add('bg-[#15803D]', 'text-white');
            })
        });
        manageSpinner(false);
};
const loadIndividualCategory = (id) => {
    let categoryUrl = `https://openapi.programming-hero.com/api/category/${id}`;
    loadPlants(categoryUrl, id);
}

loadCategories();
loadPlants(allPlantsUrl, "all");

const categoriesContainer = document.getElementById('catagories-container');
categoriesContainer.addEventListener('click', (event) => {
    //console.log(Number(event.target.id));
    if (event.target.id === "all") {
        loadPlants(allPlantsUrl, "all");
    }
    else {
        loadIndividualCategory(Number(event.target.id));
    }
})
const openModal = (id) => {
    const detailsUrl = `https://openapi.programming-hero.com/api/plant/${id}`;
    fetch(detailsUrl)
        .then(res => res.json())
        .then(data => {
            const plantDetails = data.plants;
            const modalBox = document.getElementById("modal-box");
            modalBox.innerHTML = `
                <h3 class="text-2xl font-bold">${plantDetails.name}</h3>
                <img class="w-full h-[250px]" src="${plantDetails.image}" alt="">
                <p><span class="text-lg font-semibold">Category:</span> ${plantDetails.category}</p>
                <p><span class="text-lg font-semibold">Price:</span> $${plantDetails.price}</p>
                <p><span class="text-lg font-semibold">Description:</span> ${plantDetails.description}</p>
                <div class="modal-action">
                <form method="dialog">
                    <!-- if there is a button in form, it will close the modal -->
                    <button class="btn">Close</button>
                </form>
                </div>`
            plant_details_modal.showModal();
        });
}
const addToCart = (name, price) => {
    //console.log(name,price);
    cartTotalPrice += price;
    cartArray.push({ name: name, price: price });
    appendToCartSection(cartArray);
}
const deleteFromCart = (name, price) => {
    // console.log(name,price);
    for (let i = 0; i < cartArray.length; i++) {
        if (cartArray[i].name === name) {
            cartTotalPrice -= price;
            cartArray.splice(i, 1);
            break;
        }
    }
    appendToCartSection(cartArray);
}

const appendToCartSection = (array) => {
    const yourCartContainer = document.getElementById("your-cart-container");
    //console.log(yourCartContainer);
    yourCartContainer.innerHTML = "";
    array.forEach(cart => {
        const newCartItem = document.createElement('div');
        newCartItem.classList.add('flex', 'justify-between', 'items-center', 'space-y-1', 'bg-[#F0FDF4]', 'p-2', 'mb-2');
        newCartItem.innerHTML = `
                            <div>
                                <h3>${cart.name}</h3>
                                <p>${cart.price}</p>
                            </div>
                            <div>
                                <i onclick="deleteFromCart('${cart.name}',${cart.price})" class="fa-solid fa-xmark text-red-600"></i>
                            </div>`
        yourCartContainer.appendChild(newCartItem);
    })
    if (array.length > 0) {
        const cartPrice = document.createElement('div');
        cartPrice.classList.add('p-2', 'flex', 'justify-between', 'items-center');
        cartPrice.innerHTML = `
                            <p class="text-xl font-medium">Total:</p>
                            <p class="text-xl font-medium">${cartTotalPrice}</p>
    `
        yourCartContainer.appendChild(cartPrice);
    }
}

