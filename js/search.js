

let search = document.getElementById("search");
let searchCards = document.querySelector(".search-cards");
// let countriesContainer = document.getElementById("countries");

searchCards.classList.add("hidden");

let allCountries = [];

async function fetchCountries() {
    try {
        let res = await fetch("https://ap-countries-api.vercel.app/name/%20?page=1&limit=270");
        let data = await res.json();
        allCountries = data.data || [];
    } catch (err) {
        console.error("API dan ma’lumot olishda xatolik:", err);
    }
}
fetchCountries();

search.addEventListener("input", (e) => {
    let searchValue = e.target.value.trim().toLowerCase();
    searchCards.innerHTML = "";

    if (!searchValue) {
        searchCards.classList.add("hidden");
        return;
    }

    let filtered = allCountries.filter((country) =>
        country.name.common.toLowerCase().includes(searchValue)
    );

    if (filtered.length === 0) {
        searchCards.classList.remove("hidden");
        searchCards.textContent = "Bunday davlat topilmadi..";
        return;
    }

    searchCards.classList.remove("hidden");

    filtered.forEach((el) => {
        let card = document.createElement("div");
        card.className =
            "search-card flex gap-[15px] items-center border border-gray-400 rounded-[8px] p-[8px] bg-[#2B3844] text-white cursor-pointer hover:bg-[#3a4956] transition";
        card.innerHTML = `
      <img class="h-[40px] w-[60px] object-cover rounded-sm" src="${el.flags.png}" alt="${el.name.common}">
      <div>
        <h1 class="font-bold">${el.name.common}</h1>
        <p class="text-[14px]">Region: ${el.region}</p>
      </div>
    `;

        card.addEventListener("click", () => {
            searchCards.classList.add("hidden");
            search.value = el.name.common;
            countriesContainer.innerHTML = `
        <div class="border-[1px] border-[#2B3844] bg-[#2B3844] max-w-[280px] w-full rounded-[5px] overflow-hidden">
            <img class="w-full h-[160px] object-cover" src="${el.flags.png}" alt="${el.name.common}">
            <div class="pl-[10px]">
                <h1 class="pt-[20px] text-[18px] font-bold text-[#FFFFFF]">${el.name.common}</h1>
                <p class="pt-[10px] text-[15px] text-[#FFFFFF]">Population: ${el.population.toLocaleString()}</p>
                <p class="pt-[6px] text-[15px] text-[#FFFFFF]">Region: ${el.region}</p>
                <p class="pt-[6px] text-[15px] text-[#FFFFFF] pb-[30px]">Capital: ${el.capital || "N/A"}</p>
            </div>
        </div>
      `;
        });

        searchCards.appendChild(card);
    });
});
