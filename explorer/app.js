
const cars = document.querySelectorAll(".car-card");

cars.forEach(car => {
    car.addEventListener("click", () => {
        const name = car.querySelector("h3").textContent;

        alert(`Vous explorez : ${name}`);
    });
});
