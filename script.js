// SELECT ELEMENTS
const body = document.body;
const textElements = document.querySelectorAll(".content h2, .card h3");
const images = document.querySelectorAll(".card img");

// THEME CHANGE
function changeTheme(theme) {

  if (theme === "dark") {
    body.style.backgroundColor = "#111";
    textElements.forEach(el => el.style.color = "white");
  }

  else if (theme === "light") {
    body.style.backgroundColor = "white";
    textElements.forEach(el => el.style.color = "black");
  }

  else if (theme === "blue") {
    body.style.backgroundColor = "lightblue";
    textElements.forEach(el => el.style.color = "darkblue");
  }
}

// FONT SIZE CHANGE
function changeFont(size) {
  textElements.forEach(el => {
    if (size === "small") {
      el.style.fontSize = "14px";
    } else {
      el.style.fontSize = "22px";
    }
  });
}

// HIDE / SHOW ALL IMAGES
function toggleImage() {
  images.forEach(img => {
    if (img.style.display === "none") {
      img.style.display = "block";
    } else {
      img.style.display = "none";
    }
  });
}

// RESET EVERYTHING
function resetStyle() {
  body.style.backgroundColor = "#1B333B";

  textElements.forEach(el => {
    el.style.color = "white";
    el.style.fontSize = "16px";
  });

  images.forEach(img => {
    img.style.display = "block";
  });
}

//Gate page:
let nameInput = document.getElementById("name");
let ageInput = document.getElementById("age");
let emailInput = document.getElementById("email");

let greeting = document.getElementById("greeting");
let ageMessage = document.getElementById("agemessage");

let goBtn = document.getElementById("gobtn");
let clearBtn = document.getElementById("clearbtn");

// 🔹 Live Greeting
if (nameInput) {
  nameInput.addEventListener("input", function () {
    greeting.innerText = nameInput.value 
      ? "Hello " + nameInput.value + "!" 
      : "";
  });
}

// 🔹 Age Check
if (ageInput) {
  ageInput.addEventListener("input", function () {
    let age = ageInput.value;

    if (age === "") {
      ageMessage.innerText = "";
    } 
    else if (age >= 18) {
      ageMessage.innerText = "Adult ✅";
      ageMessage.style.color = "green";
    } 
    else {
      ageMessage.innerText = "Minor,you cannot access the site! ❌";
      ageMessage.style.color = "red";
    }
  });
}

// 🔹 GO BUTTON (Validation + Alert + Redirect)
if (goBtn) {
  goBtn.addEventListener("click", function () {
    let name = nameInput.value;
    let age = ageInput.value;
    let email = emailInput.value;
    if (name === "" || age === "" || email === "") {
      alert("Please fill all fields!");
      return;
    }

    if (!email.includes("@")) {
      alert("Enter a valid email!");
      return;
    }

    if (age < 18) {
      alert("Access Denied! You are under 18 ❌");
      return;
    }

    // redirect to main website
    window.location.href="main.html";         
    // alert("Welcome " + name + " 🎉");
  });
}

// 🔹 CLEAR BUTTON
if (clearBtn) {
  clearBtn.addEventListener("click", function () {
    nameInput.value = "";
    ageInput.value = "";
    emailInput.value = "";
    greeting.innerText = "";
    ageMessage.innerText = "";
  });
}

// Fallback logic check for desktop layout links
const goMainElement = document.getElementById("Gomain");
if (goMainElement) {
  window.location.href = goMainElement.href;
}

let items = [];

// ADD ITEM
function addItem() {
  let input = document.getElementById("itemInput");
  let value = input.value.trim();

  if (value === "") {
    alert("Please enter an item");
    return;
  }
  else {
    items.push(value);
    input.value = "";
    displayItems();
  }
}

// DISPLAY ITEMS
function displayItems() {
  let list = document.getElementById("list");
  let totalCount = document.getElementById("totalCount");

  if (!list) return;
  list.innerHTML = "";

  items.forEach((item, index) => {
    let li = document.createElement("li");

    li.innerHTML = `
      ${item}
      <button onclick="deleteItem(${index})">Delete</button>
    `;

    list.appendChild(li);
  });  
  if (totalCount) {
    totalCount.innerText = items.length;
  }
}

// DELETE ITEM
function deleteItem(index) {
  items.splice(index, 1);
  displayItems();
}

// ===================================================================
// 🔹 ENHANCED REALTIME SEARCH BAR FILTER PIPELINE
// ===================================================================
document.addEventListener("DOMContentLoaded", () => {
  const searchInputField = document.getElementById("perfumeSearch");
  const navbarCategoryLinks = document.querySelectorAll(".filter-btn");
  const sidebarCollectionLinks = document.querySelectorAll(".collection-filter");
  const fragranceCards = document.querySelectorAll("#perfumeGrid .card");
  const fallbackNoResults = document.getElementById("noResults");
  const galleryTitle = document.getElementById("galleryTitle");

  let textSearchQuery = "";
  let activeCategory = "all";
  let activeCollection = "all";

  function masterFilterRegistry() {
    let matchesFoundCount = 0;

    fragranceCards.forEach(card => {
      const title = card.querySelector("h3").textContent.toLowerCase();
      const price = card.querySelector("h4") ? card.querySelector("h4").textContent.toLowerCase() : "";
      const description = card.querySelector(".card-desc") ? card.querySelector(".card-desc").textContent.toLowerCase() : "";
      
      const categoryType = card.getAttribute("data-category");
      const collectionType = card.getAttribute("data-collection");

      const matchText = title.includes(textSearchQuery) || price.includes(textSearchQuery) || description.includes(textSearchQuery);
      const matchCategory = (activeCategory === "all") || (categoryType === activeCategory);
      const matchCollection = (activeCollection === "all") || (collectionType === activeCollection);

      if (matchText && matchCategory && matchCollection) {
        card.style.display = "flex";
        matchesFoundCount++;
      } else {
        card.style.display = "none";
      }
    });

    if (fallbackNoResults) {
      fallbackNoResults.style.display = (matchesFoundCount === 0) ? "block" : "none";
    }
  }

  if (searchInputField) {
    searchInputField.addEventListener("input", (e) => {
      textSearchQuery = e.target.value.toLowerCase().trim();
      masterFilterRegistry();
    });
  }

  navbarCategoryLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      navbarCategoryLinks.forEach(el => el.classList.remove("active"));
      link.classList.add("active");
      activeCategory = link.getAttribute("data-filter");

      if (galleryTitle) {
        galleryTitle.textContent = (activeCategory === "all") ? "Best Seller Collection" : `${link.textContent} Fragrances`;
      }
      masterFilterRegistry();
    });
  });

  sidebarCollectionLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      sidebarCollectionLinks.forEach(el => el.classList.remove("active"));
      link.classList.add("active");
      activeCollection = link.getAttribute("data-collection");
      masterFilterRegistry();
    });
  });
});

// ===================================================================
// 🔹 INTERACTIVE ADD TO CART PIPELINE
// ===================================================================
let shoppingCartData = [];

window.quickView = function(targetProductName) {
  let matchedPrice = "RS. 9,000";
  const structuralCards = document.querySelectorAll("#perfumeGrid .card");

  structuralCards.forEach(card => {
    const titleText = card.querySelector("h3").textContent.trim();
    if (titleText.toLowerCase() === targetProductName.trim().toLowerCase()) {
      if (card.querySelector("h4")) {
        matchedPrice = card.querySelector("h4").textContent.trim();
      }
    }
  });

  const productObject = {
    name: targetProductName,
    price: matchedPrice,
    addedAt: new Date().toLocaleTimeString()
  };

  shoppingCartData.push(productObject);

  alert(`🛒 "${targetProductName}" (${matchedPrice}) added to your cart!\nTotal Items: ${shoppingCartData.length}`);
  console.log("Updated Application Cart Registry:", shoppingCartData);
};