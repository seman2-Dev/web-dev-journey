function topRatedRestaurant(restaurants) {
    if(!Array.isArray(restaurants) ||restaurants.length ===0) {
        return "Invalid";
    }
    let mostPopular = restaurants[0];
    for(let i=1; i<restaurants.length; i++){
        if (restaurants[i].rating > mostPopular.rating) {
            mostPopular = restaurants[i];
        }
    }
    return mostPopular.name.toUpperCase();
}

const restaurantsList =[
    {name: "Chillbox", rating: 4.5 },
    {name: "Burger King", rating: 4.8}
];
console.log(topRatedRestaurant(restaurantsList));