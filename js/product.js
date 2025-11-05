// let productCard = document.getElementById("product-card")

// let path = new URLSearchParams(location.search);
// let namePath = path.get("commonName");

// async function getSingleCountry() {
//     try {
//         let res = await fetch("https://ap-countries-api.vercel.app/name/%20?page=1&limit=270");
//         let single = await res.json();
//         let data = single?.data || [];

//         let result = data.find((el) => el.name.common === namePath);
//         productCard.innerHTML += `
//           <div class="rounded-[8px] overflow-hidden">
//                     <img class="w-[500px]" src="../assets/images/1280px-Flag_of_Germany.svg.png" alt="">
//                 </div>
//                 <div>
//                     <div class="flex items-center gap-[110px] pt-[50px]">
//                         <div>
//                             <h1 class="text-[32px] text-[#111517] font-bold">Belgium</h1>
//                             <p class="pt-[3px] text-[16px] text-[#111517]">Native Name:</p>
//                             <p class="pt-[3px] text-[16px] text-[#111517]">Population:</p>
//                             <p class="pt-[3px] text-[16px] text-[#111517]">Region:</p>
//                             <p class="pt-[3px] text-[16px] text-[#111517]">Sub Region:</p>
//                             <p class="pt-[3px] text-[16px] text-[#111517]">Capital:</p>
//                         </div>
//                         <div class="pt-[50px]">
//                             <p class="pt-[3px] text-[16px] text-[#111517]">Top Level Domain:</p>
//                             <p class="pt-[3px] text-[16px] text-[#111517]">Currencies:</p>
//                             <p class="pt-[3px] text-[16px] text-[#111517]">Languages:</p>
//                         </div>
//                     </div>
//                     <div>
//                         <p class="pt-[3px] text-[16px] text-[#111517]">Border Countries:</p>
//                     </div>
//                 </div>
//         `

//     } catch (err) {
//         console.log(err);
//     }
// }

// getSingleCountry();



let productCard = document.getElementById("product-card");

let path = new URLSearchParams(location.search);
let namePath = path.get("commonName");

async function getSingleCountry() {
    try {
        let res = await fetch("https://ap-countries-api.vercel.app/name/%20?page=1&limit=270");
        let single = await res.json();
        let data = single?.data || [];

        // Tanlangan davlatni topish
        let result = data.find((el) => el.name.common === namePath);

        // Agar topilmasa
        if (!result) {
            productCard.innerHTML = `<h1 class="text-red-600 text-[24px] font-bold">Bunday davlat topilmadi.</h1>`;
            return;
        }

        // HTML ni dinamik ravishda yaratish
        productCard.innerHTML = `
      <div class="rounded-[8px] overflow-hidden">
        <img class="w-[365px] h-[100px] sm:w-[500px] h-[350px]" src="${result.flags.png}" alt="${result.name.common}">
      </div>
      <div>
        <div class="flex items-center gap-[110px] px-[10px]  sm:pt-[50px]">
          <div>
            <h1 class="text-[35px] text-[#111517] font-bold">${result.name.common}</h1>
            <p class="pt-[3px] text-[16px] text-[#111517]"><span class="pt-[3px] text-[18px] text-[#111517] font-bold">Native Name:</span> ${result.name.nativeName
                ? Object.values(result.name.nativeName)[0].common
                : result.name.common
            }</p>
            <p class="pt-[3px] text-[16px] text-[#111517]"><span class="pt-[3px] text-[18px] text-[#111517] font-bold">Population:</span> ${result.population.toLocaleString()}</p>
            <p class="pt-[3px] text-[16px] text-[#111517]"><span class="pt-[3px] text-[18px] text-[#111517] font-bold">Region:</span> ${result.region}</p>
            <p class="pt-[3px] text-[16px] text-[#111517]"><span class="pt-[3px] text-[18px] text-[#111517] font-bold">Sub Region:</span> ${result.subregion || "N/A"}</p>
            <p class="pt-[3px] text-[16px] text-[#111517]"><span class="pt-[3px] text-[18px] text-[#111517] font-bold">Capital:</span> ${result.capital ? result.capital[0] : "N/A"
            }</p>
          </div>
          <div class="pt-[50px]">
            <p class="pt-[3px] text-[16px] text-[#111517]"><span class="pt-[3px] text-[18px] text-[#111517] font-bold">Top Level Domain:</span> ${result.tld ? result.tld.join(", ") : "N/A"
            }</p>
            <p class="pt-[3px] text-[16px] text-[#111517]"><span class="pt-[3px] text-[18px] text-[#111517] font-bold">Currencies:</span> ${result.currencies
                ? Object.values(result.currencies)
                    .map((cur) => cur.name)
                    .join(", ")
                : "N/A"
            }</p>
            <p class="pt-[3px] text-[16px] text-[#111517]"><span class="pt-[3px] text-[18px] text-[#111517] font-bold">Languages:</span> ${result.languages
                ? Object.values(result.languages).join(", ")
                : "N/A"
            }</p>
          </div>
        </div>
        <div class="px-[10px] mb-[50px]">
          <p class="pt-[3px] text-[16px] text-[#111517]"><span class="pt-[3px] text-[18px] text-[#111517] font-bold">Border Countries:</span> ${result.borders ? result.borders.join(", ") : "Chegaradoshi yo'q"}
            </p>
        </div>
      </div>
    `;
    } catch (err) {
        console.log("Xatolik:", err);
    }
}
getSingleCountry();
