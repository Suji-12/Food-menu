const menuDiv = document.getElementById("menu");
let foodItems = [];

async function getMenu() {
  try {
    const res = await fetch(
      "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/bb3807e9b0bc49958d39563eb1759406.json"
    );
    foodItems = await res.json();
    showMenu(foodItems);
  } catch (err) {
    console.error("Error:", err);
  }
}

function showMenu(items) {
  menuDiv.innerHTML = "";
  items.forEach(item => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <img src="${item.imgSrc}">
      <h3>${item.name}</h3>
      <p>$${item.price}</p>
    `;
    menuDiv.appendChild(div);
  });
}

function TakeOrder() {
  return new Promise(resolve => {
    setTimeout(() => {
      const burgers = foodItems
        .filter(i => i.name.toLowerCase().includes("burger"))
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);

      resolve({ items: burgers });
    }, 2500);
  });
}

function orderPrep(order) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ ...order, order_status: true, paid: false });
    }, 1500);
  });
}

function payOrder(order) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ ...order, paid: true });
    }, 1000);
  });
}

function thankyouFnc() {
  alert("Thank you for eating with us today!");
}

async function startOrder() {
  try {
    const order = await TakeOrder();
    const prepared = await orderPrep(order);
    const paid = await payOrder(prepared);

    if (paid.paid) thankyouFnc();
  } catch (err) {
    console.error("Order error", err);
  }
}

getMenu();
