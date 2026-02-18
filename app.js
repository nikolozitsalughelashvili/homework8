//https://github.com/nikolozitsalughelashvili/homework8.git
//control
console.log(1);

// ლექცია 8
// 🟢 1️ ძებნა მასივში
// let phones = ["iPhone", "Samsung", "Xiaomi", "Nokia"];
// •	შეამოწმე Array.isArray(phones)
// •	მომხმარებლისგან მიიღე მოდელი prompt-ით
// •	გამოიყენე includes() და indexOf()
// •	დაბეჭდე არსებობს თუ არა და მისი ინდექსი
//შესრულება:
let phones = ["iPhone", "Samsung", "Xiaomi", "Nokia"];
console.log(Array.isArray(phones));
let mobileType = prompt("შეიყვანეთ მობილურის მოდელი");
if (phones.includes(mobileType)) {
  if (phones.indexOf(mobileType) === 0) {
    document.write(
      `<p>არსებობს ასეთი მოდელი ჩვენს ჩამონათვალში და ის არის პირველი </p>`,
    );
  } else {
    document.write(
      `<p>არსებობს ასეთი მოდელი ჩვენს ჩამონათვალში და ის არის მე-${phones.indexOf(mobileType) + 1}-ე </p>`,
    );
  }
} else {
  document.write(`<p>ასეთი მოდელი ჩვენს ჩამონათვალში არ არსებობს </p>`);
}

// 2 გაერთიანება
// let categories = [
//   ["Milk", "Cheese"],
//   ["Apple", "Banana"],
//   ["Water"]
// ];
// •	შექმენი ასლი structuredClone() -ით
// •	ორიგინალი მასივი გააერთიანე  - გამოიყენე flat()
// •	დაალაგე sort()
// •	შემდეგ reverse()
// •	დაბეჭდე ორიგინალი და ასლი
//შესრულება:
let categories = [["Milk", "Cheese"], ["Apple", "Banana"], ["Water"]];
let categoriesCopy = structuredClone(categories).flat();
categoriesCopy.sort();
categoriesCopy.sort().reverse();
console.log(categories);
console.log(categoriesCopy);
document.write(`<p>${categories} </p>`);
document.write(`<p>${categoriesCopy} </p>`);
