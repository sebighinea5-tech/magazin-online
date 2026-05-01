let products = [
  { 
    name: "Telefon Smart X", 
    price: 2000, 
    category: "telefon", 
    icon: "📱", 
    description: "Telefon rapid, potrivit pentru utilizare zilnică." 
  },
  { 
    name: "Laptop Air", 
    price: 4000, 
    category: "laptop", 
    icon: "💻", 
    description: "Laptop ușor pentru facultate, lucru și multimedia." 
  },
  { 
    name: "Căști Wireless", 
    price: 300, 
    category: "accesorii", 
    icon: "🎧", 
    description: "Căști comode, cu autonomie bună." 
  },
  { 
    name: "Mouse Gaming", 
    price: 150, 
    category: "accesorii", 
    icon: "🖱️", 
    description: "Mouse precis pentru lucru și jocuri." 
  },
  { 
    name: "Tabletă Mini", 
    price: 1200, 
    category: "accesorii", 
    icon: "📟", 
    description: "Tabletă compactă pentru notițe și filme." 
  },
  { 
    name: "Laptop Pro", 
    price: 5500, 
    category: "laptop", 
    icon: "🧑‍💻", 
    description: "Laptop performant pentru proiecte complexe." 
  }
];

let usage = JSON.parse(localStorage.getItem("usage")) || {};

function track(controlName) {
  usage[controlName] = (usage[controlName] || 0) + 1;
  localStorage.setItem("usage", JSON.stringify(usage));
  showStats();
}

function renderProducts() {
  let lista = document.getElementById("lista");
  if (!lista) return;

  let search = document.getElementById("search").value.toLowerCase();
  let category = document.getElementById("category").value;

  lista.innerHTML = "";

  let filteredProducts = products.filter(function(product) {
    return product.name.toLowerCase().includes(search) &&
           (category === "toate" || product.category === category);
  });

  if (filteredProducts.length === 0) {
    lista.innerHTML = "<p>Nu există produse pentru căutarea aleasă.</p>";
    return;
  }

  filteredProducts.forEach(function(product) {
    lista.innerHTML += `
      <div class="card">
        <div class="product-icon">${product.icon}</div>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <strong>${product.price} lei</strong>
        <br>
        <button onclick="addToCart('${product.name}', ${product.price})">
          Adaugă în coș
        </button>
      </div>
    `;
  });
}

function addToCart(name, price) {
  track("Adăugare produs");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let existingProduct = cart.find(function(item) {
    return item.name === name;
  });

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
    cart.push({
      name: name,
      price: price,
      quantity: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " a fost adăugat în coș!");
}

function renderCart() {
  let cos = document.getElementById("cos");
  if (!cos) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cos.innerHTML = "";

  if (cart.length === 0) {
    cos.innerHTML = "<p>Coșul este gol. Mergi la pagina Produse pentru a adăuga produse.</p>";
    return;
  }

  let total = 0;

  cart.forEach(function(item) {
    let subtotal = item.price * item.quantity;
    total += subtotal;

    cos.innerHTML += `
      <div class="cart-item">
        <strong>${item.name}</strong><br>
        Cantitate: ${item.quantity}<br>
        Preț: ${item.price} lei<br>
        Subtotal: ${subtotal} lei
      </div>
    `;
  });

  cos.innerHTML += `<p class="total">Total: ${total} lei</p>`;
  cos.innerHTML += `<button onclick="clearCart()">Golește coșul</button>`;
}

function clearCart() {
  localStorage.removeItem("cart");
  renderCart();
  alert("Coșul a fost golit.");
}

function validateOrder() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let address = document.getElementById("address").value.trim();
  let err = document.getElementById("err");

  err.innerText = "";

  if (name.length < 3) {
    err.innerText = "Numele trebuie să aibă minimum 3 caractere.";
    return false;
  }

  if (!email.includes("@") || !email.includes(".")) {
    err.innerText = "Introduceți un email valid.";
    return false;
  }

  if (isNaN(phone) || phone.length < 10) {
    err.innerText = "Telefonul trebuie să conțină minimum 10 cifre.";
    return false;
  }

  if (address.length < 5) {
    err.innerText = "Adresa trebuie să aibă minimum 5 caractere.";
    return false;
  }

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    err.innerText = "Coșul este gol. Adaugă cel puțin un produs.";
    return false;
  }

  alert("Comanda a fost trimisă cu succes!");
  localStorage.removeItem("cart");
  renderCart();
  return false;
}

function validateContact() {
  let name = document.getElementById("contactName").value.trim();
  let email = document.getElementById("contactEmail").value.trim();
  let message = document.getElementById("message").value.trim();
  let err = document.getElementById("contactErr");

  err.innerText = "";

  if (name.length < 3) {
    err.innerText = "Numele trebuie să aibă minimum 3 caractere.";
    return false;
  }

  if (!email.includes("@") || !email.includes(".")) {
    err.innerText = "Introduceți un email valid.";
    return false;
  }

  if (message.length < 10) {
    err.innerText = "Mesajul trebuie să aibă minimum 10 caractere.";
    return false;
  }

  alert("Mesajul a fost trimis!");
  return false;
}

function setBg(color) {
  document.body.style.background = color;
  localStorage.setItem("bg", color);
  track("Schimbare fundal");
}

function setText(color) {
  document.body.style.color = color;
  localStorage.setItem("text", color);
  track("Schimbare text");
}

function resetTheme() {
  localStorage.removeItem("bg");
  localStorage.removeItem("text");
  document.body.style.background = "#f4f6f8";
  document.body.style.color = "#111";
}

function showStats() {
  let stats = document.getElementById("stats");
  if (!stats) return;

  stats.innerHTML = "";

  let keys = Object.keys(usage);

  if (keys.length === 0) {
    stats.innerHTML = "<p>Nu există încă accesări înregistrate.</p>";
    return;
  }

  keys.forEach(function(key) {
    stats.innerHTML += `
      <div class="stat-row">
        ${key}: <strong>${usage[key]}</strong>
      </div>
    `;
  });
}

window.onload = function() {
  let bg = localStorage.getItem("bg");
  let text = localStorage.getItem("text");

  if (bg) document.body.style.background = bg;
  if (text) document.body.style.color = text;

  renderProducts();
  renderCart();
  showStats();
};