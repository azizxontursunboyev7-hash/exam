// 9-savol

// function rekursivYigindi(n) {
//   if (n <= 1) {
//     return n;
//   }
//   return n + rekursivYigindi(n - 1);
// }

// console.log(rekursivYigindi(5));
// console.log(rekursivYigindi(10));
// console.log(rekursivYigindi(1));

// 10-savol

// const mahsulotlar = [
//   { nom: "Noutbuk", narx: 8500000, miqdor: 3 },
//   { nom: "Telefon", narx: 4200000, miqdor: 7 },
//   { nom: "Quloqlik", narx: 350000, miqdor: 15 },
//   { nom: "Kamera", narx: 6100000, miqdor: 4 },
// ];
// mahsulotlar.sort((a, b) => {
//   const jamiA = a.narx * a.miqdor;
//   const jamiB = b.narx * b.miqdor;
//   return jamiB - jamiA;
// });
// const engYaxshiMahsulot = mahsulotlar[0].nom;

// console.log(
//   `"${engYaxshiMahsulot}" (${(mahsulotlar[0].narx * mahsulotlar[0].miqdor).toLocaleString()} — eng yuqori)`,
// );

// 11-savol

// const xodimlar = [
//   { ism: "Sarvar", bolim: "IT", maosh: 5500000 },
//   { ism: "Nilufar", bolim: "Moliya", maosh: 4800000 },
//   { ism: "Jasur", bolim: "IT", maosh: 7200000 },
//   { ism: "Madina", bolim: "HR", maosh: 4200000 },
//   { ism: "Ulugbek", bolim: "IT", maosh: 6100000 },
//   { ism: "Zulfiya", bolim: "Moliya", maosh: 5000000 },
// ];

// const itXodimlari = xodimlar.filter((xodim) => xodim.bolim === "IT");
// const jamiMaosh = itXodimlari.reduce((sum, xodim) => sum + xodim.maosh, 0);
// const ortachaMaosh = jamiMaosh / itXodimlari.length;

// console.log(`IT bo'limi o'rtacha maoshi: ${ortachaMaosh.toFixed(2)} so'm`);

// 12-savol

// class BankHisobi {
//   constructor(egaIsmi, boshlangichBalans) {
//     this.egaIsmi = egaIsmi;
//     this.balans = boshlangichBalans;
//   }
//   pulTashlash(summa) {
//     this.balans += summa;
//     console.log(
//       `Tashlandi: +${summa.toLocaleString()} so'm | Balans: ${this.balans.toLocaleString()} so'm`,
//     );
//   }
//   pulYechish(summa) {
//     if (summa > this.balans) {
//       console.log("❌ Balans yetarli emas");
//     } else {
//       this.balans -= summa;
//       console.log(
//         `Yechildi: -${summa.toLocaleString()} so'm | Balans: ${this.balans.toLocaleString()} so'm`,
//       );
//     }
//   }
//   balansniKor() {
//     console.log(`${this.egaIsmi} hisobi: ${this.balans.toLocaleString()} so'm`);
//   }
// }

// const hisob = new BankHisobi("Kamola", 1000000);
// hisob.balansniKor(); // Kamola hisobi: 1,000,000 so'm
// hisob.pulTashlash(500000); // Tashlandi: +500,000 so'm | Balans: 1,500,000 so'm
// hisob.pulYechish(2000000); // ❌ Balans yetarli emas
// hisob.pulYechish(800000); // Yechildi: -800,000 so'm | Balans: 700,000 so'm
// hisob.balansniKor(); // Kamola hisobi: 700,000 so'm

// 13-savol (JavaScript kod) html,css `to-do.royxat` faylida

// const input = document.getElementById("vazifa");
// const tugma = document.getElementById("qosh");
// const royxat = document.getElementById("royxat");

// tugma.addEventListener("click", function () {
//   const matn = input.value.trim();
//   if (matn === "") {
//     alert("Vazifa matnini kiriting!");
//     return;
//   }
//   const li = document.createElement("li");
//   li.innerHTML = `<span>${matn}</span>
//         <button class="del-btn">O'chirish</button>`;
//   li.querySelector(".del-btn").addEventListener("click", function () {
//     li.remove();
//   });
//   royxat.appendChild(li);
//   input.value = "";
//   input.focus();
// });

// 14-savol

// function foydalanuvchiOl(id) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (id > 0) resolve({ id, ism: "Sherzod" });
//       else reject("foydalanuvchi topilmadi");
//     }, 1000);
//   });
// }

// function buyurtmalarOl(id) {
//   return new Promise((resolve) => {
//     setTimeout(() => resolve(["Noutbuk", "Telefon"]), 1500);
//   });
// }

// function bildirishnomalarOl(id) {
//   return new Promise((resolve) => {
//     setTimeout(() => resolve(3), 800);
//   });
// }

// async function dashboardniYukla(userId) {
//   try {
//     const [foydalanuvchi, buyurtmalar, bildirishnomalar] = await Promise.all([
//       foydalanuvchiOl(userId),
//       buyurtmalarOl(userId),
//       bildirishnomalarOl(userId),
//     ]);
//     console.log(`👤 Foydalanuvchi: ${foydalanuvchi.ism}`);
//     console.log(`🛒 Buyurtmalar: ${buyurtmalar.join(", ")}`);
//     console.log(`🔔 Bildirishnomalar: ${bildirishnomalar} ta`);
//     console.log("---");
//   } catch (xato) {
//     console.log("❌ Xato:", xato);
//     console.log("---");
//   }
// }

// await dashboardniYukla(1);
// await dashboardniYukla(-5);

// 15-savol

// function buyurtmaYarat({
//   ism,
//   mahsulot,
//   miqdor = 1,
//   yetkazish = "standart",
//   chegirma = 0,
// }) {
//   const mahsulotNarxlari = {
//     Kitob: 50000,
//     Noutbuk: 8000000,
//     Telefon: 4000000,
//   };
//   const narx = mahsulotNarxlari[mahsulot] || 0;
//   const yetkazishNarxi = yetkazish === "tezkor" ? 35000 : 15000;
//   const chegirmaMiqdori = narx * miqdor * (chegirma / 100);
//   const jami = narx * miqdor - chegirmaMiqdori + yetkazishNarxi;
//   return {
//     ism,
//     mahsulot,
//     miqdor,
//     yetkazishNarxi,
//     chegirma: `${chegirma}%`,
//     jami: jami,
//   };
// }

// const buyurtma = buyurtmaYarat({
//   ism: "Dilnoza",
//   mahsulot: "Kitob",
//   miqdor: 3,
//   yetkazish: "tezkor",
//   chegirma: 10,
// });

// console.log(buyurtma);


// 16-savol

// function matritsaYigindi(matritsa) {
//   let engKattaYigindi = -Infinity;
//   let engKattaIndeks = 0;
//   for (let i = 0; i < matritsa.length; i++) {
//     const qatorYigindisi = matritsa[i].reduce((sum, son) => sum + son, 0);
//     let belgi = "";
//     if (qatorYigindisi > engKattaYigindi) {
//       engKattaYigindi = qatorYigindisi;
//       engKattaIndeks = i;
//       belgi = " - yegindi";
//     }
//     console.log(`${i}-qator yig'indisi: ${qatorYigindisi}${belgi}`);
//   }
//   console.log(
//     `Eng katta yig'indi: ${engKattaIndeks}-qator (${engKattaYigindi})`,
//   );
//   return engKattaIndeks;
// }

// const m = [
//   [3, 7, 2],
//   [8, 1, 9],
//   [4, 6, 5],
// ];

// matritsaYigindi(m);

// 17-savol

// function hisoblagichYarat(boshlangich = 0) {
//   let joriyQiymat = boshlangich;
//   return {
//     oshir() {
//       joriyQiymat++;
//       console.log(joriyQiymat);
//       return joriyQiymat;
//     },
//     kamayt() {
//       joriyQiymat--;
//       console.log(joriyQiymat);
//       return joriyQiymat;
//     },
//     reset() {
//       joriyQiymat = boshlangich;
//       console.log(`Reset: ${joriyQiymat}`);
//     },
//     qiymat() {
//       return joriyQiymat;
//     },
//   };
// }

// const a = hisoblagichYarat(0);
// const b = hisoblagichYarat(10);

// a.oshir();
// a.oshir();
// a.oshir();
// b.oshir();
// b.kamayt();
// console.log("a ning qiymati:", a.qiymat());
// b.reset();
// console.log("b ning qiymati:", b.qiymat());
