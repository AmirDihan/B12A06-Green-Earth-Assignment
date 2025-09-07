let loadCategories = () => {
    let categoriesContainer = document.getElementById("catagories-container");
    categoriesContainer.innerHTML = "";
    const element = document.createElement('div');
    element.innerHTML = `<p id="category-all" class="p-2 rounded-md hover:bg-[#14532D] hover:text-white">All Tress</p>`;
    categoriesContainer.appendChild(element);
    const url = "https://openapi.programming-hero.com/api/categories";
    fetch(url)
        .then(res => res.json())
        .then(data => {
            const categories = data.categories;
            //console.log(typeof categories, Array.isArray(categories)); object true
            categories.forEach(category => {
                const newElement = document.createElement('div');
                newElement.innerHTML = `<p id="category-${category.id}" class="p-2 rounded-md hover:bg-[#14532D] hover:text-white">${category.category_name}</p>`
                //console.log(element);
                categoriesContainer.appendChild(newElement);
            })
        });
}
let loadAllPlants = () => {
    const url = "https://openapi.programming-hero.com/api/plants";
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
                    `<div class="card space-y-4 p-4 bg-white shadow-md h-full">
                        <div>
                            <img class="w-11/12 mx-auto h-[200px]" src="${plant.image}" alt="">
                        </div>
                        <div class="space-y-3">
                            <h5 class="text-xl font-semibold">${plant.name}</h5>
                            <p>${plant.description}</p>
                            <div class="flex justify-between">
                                <span class="category text-[#15803D] bg-[#DCFCE7] px-3 py-1 rounded-3xl">${plant.category}</span>
                                <p class="text-xl font-medium">$${plant.price}</p>
                            </div>
                        </div>
                        <button class="w-full bg-[#15803D] py-3 rounded-3xl text-white">Add to Cart</button>
                    </div>
                    `
                cardContainer.appendChild(card);
            })
        });
};
loadCategories();
loadAllPlants();
