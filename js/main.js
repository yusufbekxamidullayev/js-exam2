let countries = document.getElementById("countries");
let loadingScreen = document.getElementById("loading");

async function getCountries(){
    try{
        let res = await fetch("https://ap-countries-api.vercel.app/name/%20?page=1&limit=270");
        let countriesData = await  res.json();

        
        countriesData?.data?.map((el) => {
            countries.innerHTML += `
               <div class="border-[1px] border-[#2B3844] bg-[#2B3844] max-w-[300px] w-full rounded-[5px] overflow-hidden xl:max-w-[280px]">
                    <a href="./pages/product.html?commonName=${el.name.common}" class="">
                        <img class="w-full h-[160px] hover:scale-110 transition-transform duration-300 ease" src="${el.flags.png}" alt="">
                    </a>
                    <div class="pl-[10px]">
                        <h1 class="pt-[20px] text-[18px] font-bold text-[#FFFFFF]">${el.name.common}</h1>
                        <p class="pt-[10px] text-[15px] text-[#FFFFFF]">Population: ${el.population}</p>
                        <p class="pt-[6px] text-[15px] text-[#FFFFFF]">Region: ${el.region}</p>
                        <p class="pt-[6px] text-[15px] text-[#FFFFFF] pb-[30px]">Capital: ${el.capital}</p>
                    </div>
                </div>
            `
        })
        
    }catch(err){
        console.log(err);
    }
}

getCountries()

window.addEventListener("load", function () {
    loadingScreen.classList.add("hidden")
})


