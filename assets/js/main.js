const products = [
  {
    id: 0,
    image: "./assets/img/p1.png",
    title: "VS Pace Mens Trainers",
    price: 120,
    discount: 50,
  },
  {
    id: 1,
    image: "./assets/img/p2.png",
    title: "Infernus V3",
    price: 100,
    discount: 0,
  },
  {
    id: 2,
    image: "./assets/img/p3.png",
    title: "Alpha All-Purpose Gen Z",
    price: 20,
    discount: 30,
  },
  {
    id: 3,
    image: "./assets/img/p4.png",
    title: "A11 Sky",
    price: 20,
    discount: 15,
  },
  {
    id: 4,
    image: "./assets/img/p5.png",
    title: "Urban Tracks ",
    price: 100,
    discount: 0,
  },
  {
    id: 5,
    image: "./assets/img/p6.png",
    title: "Court Vision",
    price: 20,
    discount: 0,
  },
  {
    id: 6,
    image: "./assets/img/p7.png",
    title: "Classic Core 99",
    price: 20,
    discount: 15,
  },
  {
    id: 7,
    image: "./assets/img/p8.png",
    title: "Quick Pace V2",
    price: 100,
    discount: 10,
  },
  {
    id: 8,
    image: "./assets/img/p9.png",
    title: "Air Max T6 Waterproof ",
    price: 20,
    discount: 0,
  },
  {
    id: 9,
    image: "./assets/img/p10.png",
    title: "High Breed F2",
    price: 20,
    discount: 40,
  },
];

///// SAVE CART DATA TO LOCALSTORAGE
function saveToLocalStorage() {
  const cartData = {
    cartItems: cartItems,
    cartCount: cartCount,
    totalPrice: totalPrice
  };
  localStorage.setItem('shoppingCart', JSON.stringify(cartData))
}

///// LOAD CART DATA FROM LOCALSTORAGE
function loadFromLocalStorage() {
  const savedCart = localStorage.getItem('shoppingCart')
  if (savedCart) {
    const cartData = JSON.parse(savedCart)
    cartItems = cartData.cartItems || []
    cartCount = cartData.cartCount || 0
    
    // Recalculate total price from cart items to ensure accuracy
    totalPrice = 0
    cartItems.forEach(product => {
      totalPrice += product.price * (1 - product.discount / 100)
    })
    
    ////UPDATE CART COUNT AND TOTAL PRICE
    productsCount.textContent = cartCount
    totalPriceElement.textContent = `$${totalPrice.toFixed(2)}`

    const tableVisible = cartCount > 0;
    emptyCart.style.display = tableVisible ? "none" : "block";
    cartTableContainer.style.display = tableVisible ? "block" : "none";
    
    if (tableVisible) {
      // RENDER CART ITEMS
      cartItems.forEach(product => {
        cartBody.innerHTML += `
              <tr data-id="${product.id}">
                <td><img src="${product.image}" alt="" width="100px" /></td>
                <td>${product.title}</td>
                <td>$${(product.price * (1 - product.discount / 100)).toFixed(2)}</td>
                <td><button class="delete-btn">Delete</button></td>
              </tr>
        `;
      });
    }
  }
}

/////SHOW PRODUCTS
const box = document.querySelector("#all-products")
products.forEach(product => {
  const hasDiscount = product.discount > 0
  const displayPrice = hasDiscount ? (product.price * (1 - product.discount / 100)).toFixed(2) : product.price.toFixed(2)
  
  box.innerHTML += `
    <div class="box">
      <span class="discount" style="display: ${hasDiscount ? 'block' : 'none'}">${product.discount}% OFF</span>
      <div class="img-box">
        <img class="images" src="${product.image}" />
      </div>
      <div class="bottom">
        <p>${product.title}</p>
        <div><span>$${displayPrice}</span><del style="text-decoration: line-through; display: ${hasDiscount ? 'block' : 'none'}">$${product.price.toFixed(2)}</del></div>
        <button class="add-btn">Add to cart</button>
      </div>
    </div>`
});


////SEARCH PRODUCT
const searchInput = document.querySelector("#search")
searchInput.addEventListener("input", (e) => {
  const searchValue = e.target.value.toLowerCase()
  const filteredProducts = products.filter(product => product.title.toLowerCase().includes(searchValue))
  box.innerHTML = ""
  filteredProducts.forEach(product => {
    const hasDiscount = product.discount > 0
    const displayPrice = hasDiscount ? (product.price * (1 - product.discount / 100)).toFixed(2) : product.price.toFixed(2)
    box.innerHTML += `  
    <div class="box">
      <span class="discount" style="display: ${hasDiscount ? 'block' : 'none'}">${product.discount}% OFF</span>
      <div class="img-box">
        <img class="images" src="${product.image}" />
      </div>
      <div class="bottom">
        <p>${product.title}</p>
        <div><span>$${displayPrice}</span><del style="text-decoration: line-through; display: ${hasDiscount ? 'block' : 'none'}">$${product.price.toFixed(2)}</del></div>
        <button class="add-btn">Add to cart</button>
      </div>
    </div>` 
  })
  })

  //////CART SHOW
  const cartBtn = document.querySelector("#cartIcon")
  const cartBox = document.querySelector("#cart")
  const overlay = document.querySelector("#overlay")
  
  cartBtn.addEventListener("click", () => {
    cartBox.style.display = "block"
    overlay.style.display = "block"
  })

  //////CLOSE CART WHEN CLICKING OUTSIDE
  document.addEventListener("click", (e) => {
    if (!cartBox.contains(e.target) && !cartBtn.contains(e.target)) {
      cartBox.style.display = "none"
      overlay.style.display = "none"
    }
  })


////ADD TO CART
  const addBtn = document.querySelectorAll(".add-btn")
  const productsCount = document.querySelector("#cartIcon #count")
  const cartBody = document.querySelector("table tbody")
  const cartTableContainer = document.querySelector("#cartItem .contain");
  const emptyCart = document.querySelector("#cartItem #emptyCart")
  const totalPriceElement = document.querySelector(".foot #total")
  let cartCount = 0
  let totalPrice = 0
  let cartItems = [] 

  
  // LOAD CART FROM LOCALSTORAG
  loadFromLocalStorage()
  
  addBtn.forEach((add, index) => {
      add.addEventListener("click", () => {
        const product = products[index]
        
        // CHECK IF PRODUCT ALREADY EXISTS IN CART
        const productExists = cartItems.some(item => item.id === product.id)
        
        // IF PRODUCT ALREADY EXISTS IN CART DONT ADD AGAIN
        if (productExists) {
          alert("This product is already in the cart!")
          return 
        }
        
        // ADD THE PRODUCT TO THE CARTITEMS ARRAY WITH THE DISCOUNTED PRICE
        const discountedPrice = product.price * (1 - product.discount / 100)
        cartItems.push({
          ...product,
          actualPrice: discountedPrice
        })
        
        ////UPDATE CART COUNT
        cartCount++
        productsCount.textContent = cartCount

        ///// TOGGLE CART UI VISIBILITY
        const tableVisible = cartCount > 0;
        emptyCart.style.display = tableVisible ? "none" : "block";
        cartTableContainer.style.display = tableVisible ? "block" : "none";
        /////CALCULATE TOTAL PRICE
        totalPrice += discountedPrice
        totalPriceElement.textContent = `$${totalPrice.toFixed(2)}`
          
        ////ADD THE NEW PRODUCT TO THE CART
        cartBody.innerHTML += `
                <tr data-id="${product.id}">
                  <td><img src="${product.image}" alt="" width="100px" /></td>
                  <td>${product.title}</td>
                  <td class="product-price">$${discountedPrice.toFixed(2)}</td>
                  <td><button class="delete-btn">Delete</button></td>
                </tr>
            `
            
        /////SAVE CART DATA TO LOCALSTORAGE
        saveToLocalStorage()
    })
  });


  //////DELETE FROM CART
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) {
      const row = e.target.closest('tr');
      const productPrice = parseFloat(row.cells[2].textContent.replace("$", ""));
      const productId = parseInt(row.dataset.id);
      
      ////// REMOVE THE PRODUCT FROM THE CARTITEMS ARRAY
      cartItems = cartItems.filter(item => item.id !== productId);
      
      ////// UPDATE CART COUNT AND TOTAL PRICE
      cartCount--;
      totalPrice -= productPrice;
      productsCount.textContent = cartCount;
      totalPriceElement.textContent = `$${totalPrice.toFixed(2)}`;
      
      ///// REMOVE THE ROW
      row.remove();
      
////// TOGGLE CART UI VISIBILITY
      const tableVisible = cartCount > 0;
      emptyCart.style.display = tableVisible ? "none" : "block";
      cartTableContainer.style.display = tableVisible ? "block" : "none";
      
      ///////SAVE CART DATA TO LOCALSTORAGE
      saveToLocalStorage();
    }
  })
