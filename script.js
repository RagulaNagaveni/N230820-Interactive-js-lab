const canteenName = "Campus Canteen";
const gstRate = 0.05;
const discountRate = 0.10;

var welcomeMessage = "Welcome to " + canteenName;
let cart = [];

const foodItems = [
  { id: "rice", name: "Veg Fried Rice", price: 80 },
  { id: "biryani", name: "Chicken Biryani", price: 150 },
  { id: "dosa", name: "Masala Dosa", price: 60 },
  { id: "sandwich", name: "Sandwich", price: 50 },
  { id: "juice", name: "Fresh Juice", price: 40 }
];

// Function declaration
function calculateTotal(price, quantity) {
  return price * quantity;
}

// Function expression
const calculateGST = function(amount) {
  return amount * gstRate;
};

// Arrow function
const calculateDiscount = (amount) =>
  amount >= 200 ? amount * discountRate : 0;

// Lexical scope
function demonstrateLexicalScope() {
  const message = "Inner function can access outer variable.";

  function innerFunction() {
    return message;
  }

  return innerFunction();
}

// IIFE
(function initializeApplication() {
  console.log("Canteen Application Initialized");
})();

function showOutput(elementId, message) {
  document.getElementById(elementId).textContent = message;
  console.log(message);
}

// MODULE 1: Variables and Scope
document.getElementById("scopeBtn").addEventListener("click", function() {
  var oldStyle = "var can be reassigned and redeclared.";
  let cartItems = 2;
  const taxPercent = 5;

  let blockMessage = "";

  if (true) {
    let blockValue = "let exists inside this block.";
    const blockConstant = "const exists inside this block.";

    blockMessage = blockValue + "\n" + blockConstant;
  }

  function functionScopeExample() {
    let temporaryBill = 300;
    return "Function scope: ₹" + temporaryBill;
  }

  const result = [
    "Global scope: " + canteenName,
    oldStyle,
    "let cartItems = " + cartItems,
    "const taxPercent = " + taxPercent + "%",
    blockMessage,
    functionScopeExample(),
    "Lexical scope: " + demonstrateLexicalScope()
  ].join("\n\n");

  showOutput("scopeOutput", result);
});

// MODULE 2: Functions
document.querySelectorAll(".demo-function").forEach(function(button) {
  button.addEventListener("click", function() {
    const kind = button.dataset.kind;
    let message = "";

    if (kind === "declaration") {
      message = "Function Declaration: ₹" +
        calculateTotal(100, 2);
    } else if (kind === "expression") {
      message = "Function Expression: GST = ₹" +
        calculateGST(500).toFixed(2);
    } else if (kind === "arrow") {
      message = "Arrow Function: Discount = ₹" +
        calculateDiscount(500).toFixed(2);
    }

    showOutput("functionOutput", message);
  });
});

// Anonymous function
document.getElementById("anonymousBtn").addEventListener("click", function() {
  showOutput("functionOutput", "Anonymous function executed!");
});

// IIFE
document.getElementById("iifeBtn").addEventListener("click", function() {
  (function() {
    showOutput("functionOutput", "IIFE executed immediately!");
  })();
});

// Parameters and return values
document.getElementById("parameterBtn").addEventListener("click", function() {
  function addToCart(item, quantity) {
    return item + " × " + quantity;
  }

  function welcome() {
    return "Welcome to RGUKT Canteen";
  }

  showOutput(
    "functionOutput",
    "With parameters: " + addToCart("Biryani", 2) +
    "\nWithout parameters: " + welcome() +
    "\nReturn value: ₹" + calculateTotal(100, 3) +
    "\nWithout explicit return: Check console."
  );

  console.log("Order placed successfully");
});

// MODULE 3: Events
const mouseDemo = document.getElementById("mouseDemo");

mouseDemo.addEventListener("mouseover", function() {
  mouseDemo.classList.add("active");
  mouseDemo.textContent = "Mouse entered!";
});

mouseDemo.addEventListener("mouseout", function() {
  mouseDemo.classList.remove("active");
  mouseDemo.textContent = "Mouse left!";
});

mouseDemo.addEventListener("dblclick", function() {
  mouseDemo.textContent = "Double click detected!";
});

document.getElementById("mouseTestBtn").addEventListener("click", function() {
  showOutput("triggerOutput", "Mouse click event detected!");
});

// Keyboard events
document.getElementById("keyInput").addEventListener("keydown", function(event) {
  document.getElementById("keyResult").textContent =
    "Key pressed: " + event.key;
  console.log(event.key);
});

// Search input event
document.getElementById("searchInput").addEventListener("input", function(event) {
  const query = event.target.value.toLowerCase();

  let count = 0;

  document.querySelectorAll(".food-card").forEach(function(card) {
    const matches = card.dataset.name.toLowerCase().includes(query);

    card.hidden = !matches;

    if (matches) count++;
  });

  document.getElementById("searchResult").textContent =
    count + " food items found.";
});

// Focus and blur events
document.getElementById("studentName").addEventListener("focus", function() {
  document.getElementById("focusResult").textContent =
    "Focus event occurred!";
});

document.getElementById("studentName").addEventListener("blur", function() {
  document.getElementById("focusResult").textContent =
    "Blur event occurred!";
});

// MODULE 4: Event Handling
function inlineDemo() {
  showOutput("triggerOutput", "Inline event executed!");
}

window.inlineDemo = inlineDemo;

// DOM event property
document.getElementById("domEventBtn").onclick = function() {
  showOutput("triggerOutput", "DOM event property executed!");
};

// addEventListener
const triggerButton = document.getElementById("triggerEventBtn");

function triggerMessage() {
  showOutput("triggerOutput", "Event listener executed!");
}

triggerButton.addEventListener("click", triggerMessage);

// removeEventListener
document.getElementById("removeListenerBtn").addEventListener("click", function() {
  triggerButton.removeEventListener("click", triggerMessage);

  showOutput("triggerOutput", "Event listener removed!");
});

// Programmatically trigger click()
document.getElementById("autoAddBtn").addEventListener("click", function() {
  document.querySelector('.add-btn[data-id="rice"]').click();
});

// Custom event listener
document.getElementById("cart").addEventListener("cartUpdated", function() {
  showOutput("triggerOutput", "Custom cartUpdated event received!");
});

// dispatchEvent
document.getElementById("customEventBtn").addEventListener("click", function() {
  const event = new Event("cartUpdated");

  document.getElementById("cart").dispatchEvent(event);
});

// MODULE 5: Popup Boxes
document.getElementById("alertBtn").addEventListener("click", function() {
  alert("Welcome to Campus Canteen!");
});

document.getElementById("confirmBtn").addEventListener("click", function() {
  let result = confirm("Do you want to place the order?");

  showOutput(
    "triggerOutput",
    result ? "Order Confirmed!" : "Order Cancelled!"
  );
});

document.getElementById("promptBtn").addEventListener("click", function() {
  let customerName = prompt("Enter your name:");

  document.getElementById("promptResult").textContent =
    customerName === null ? "Cancelled" : "Hello " + customerName;
});

// MINI APPLICATION: Shopping Cart
function addItem(id) {
  const selectedFood = foodItems.find(function(item) {
    return item.id === id;
  });

  if (!selectedFood) return;

  const existingItem = cart.find(function(item) {
    return item.id === id;
  });

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      ...selectedFood,
      quantity: 1
    });
  }

  renderCart();

  document.getElementById("cart").dispatchEvent(
    new Event("cartUpdated")
  );
}

// Increase or decrease quantity
function changeQuantity(id, amount) {
  const item = cart.find(function(item) {
    return item.id === id;
  });

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(function(item) {
      return item.id !== id;
    });
  }

  renderCart();
}

// Remove item
function removeItem(id) {
  cart = cart.filter(function(item) {
    return item.id !== id;
  });

  renderCart();
}

// Display cart and calculate bill
function renderCart() {
  const cartItemsElement = document.getElementById("cartItems");

  const itemCount = cart.reduce(function(total, item) {
    return total + item.quantity;
  }, 0);

  document.getElementById("cartCount").textContent = itemCount;

  if (cart.length === 0) {
    cartItemsElement.textContent = "Your cart is empty.";
  } else {
    cartItemsElement.innerHTML = cart.map(function(item) {
      return `
        <div class="cart-row">
          <div>
            <strong>${item.name}</strong>
            <small>₹${item.price} each</small>
            <small>Subtotal: ₹${item.price * item.quantity}</small>
          </div>

          <div class="quantity-controls">
            <button data-action="decrease" data-id="${item.id}">−</button>
            <span>${item.quantity}</span>
            <button data-action="increase" data-id="${item.id}">+</button>
          </div>

          <button class="remove-item"
            data-action="remove"
            data-id="${item.id}">
            Remove
          </button>
        </div>
      `;
    }).join("");
  }

  const subtotal = cart.reduce(function(total, item) {
    return total + calculateTotal(item.price, item.quantity);
  }, 0);

  const gst = calculateGST(subtotal);
  const discount = calculateDiscount(subtotal);
  const grandTotal = subtotal + gst - discount;

  document.getElementById("subtotal").textContent =
    "₹" + subtotal.toFixed(2);

  document.getElementById("gst").textContent =
    "₹" + gst.toFixed(2);

  document.getElementById("discount").textContent =
    "₹" + discount.toFixed(2);

  document.getElementById("grandTotal").textContent =
    "₹" + grandTotal.toFixed(2);
}

// Cart quantity and remove button events
document.getElementById("cartItems").addEventListener("click", function(event) {
  const button = event.target.closest("button[data-action]");

  if (!button) return;

  const id = button.dataset.id;
  const action = button.dataset.action;

  if (action === "increase") {
    changeQuantity(id, 1);
  }

  if (action === "decrease") {
    changeQuantity(id, -1);
  }

  if (action === "remove") {
    removeItem(id);
  }
});

// Add to cart buttons
document.querySelectorAll(".add-btn").forEach(function(button) {
  button.addEventListener("click", function() {
    addItem(button.dataset.id);
  });
});

// Clear cart
document.getElementById("clearCartBtn").addEventListener("click", function() {
  cart = [];
  renderCart();
});

// Place order
document.getElementById("checkoutBtn").addEventListener("click", function() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const confirmed = confirm("Do you want to place this order?");

  if (!confirmed) {
    return;
  }

  const customerName = prompt("Enter your name:");

  if (customerName === null || customerName.trim() === "") {
    alert("Please enter your name. Order not placed.");
    return;
  }

  const total = document.getElementById("grandTotal").textContent;

  const orderEvent = new CustomEvent("orderPlaced", {
    detail: {
      customerName: customerName,
      total: total,
      status: "Success"
    }
  });

  document.dispatchEvent(orderEvent);

  alert(
    "Order placed successfully, " +
    customerName + "! Total: " + total
  );

  console.log("Order placed:", orderEvent.detail);

  cart = [];
  renderCart();
});

// Custom order event
document.addEventListener("orderPlaced", function(event) {
  console.log("Custom order event:", event.detail);
});

// DOM loaded event
document.addEventListener("DOMContentLoaded", function() {
  console.log("Campus Canteen is ready!");
});

// Window resize event
window.addEventListener("resize", function() {
  console.log("Window resized:", window.innerWidth);
});

// Initial display
renderCart();

// LAB 03 EXTENSION: Typed.js, particles.js and Vanilla Tilt
function initializeLibraryEffects() {
  if (window.Typed) {
    new Typed("#typed-text", {
      strings: [
        "Smart ordering.",
        "Fresh food, happy campus!",
        "Order your favourite meal!"
      ],
      typeSpeed: 55,
      backSpeed: 35,
      backDelay: 1400,
      startDelay: 300,
      loop: true,
      showCursor: true,
      cursorChar: "|"
    });
  } else {
    console.warn("Typed.js could not be loaded.");
  }

  if (window.particlesJS) {
    particlesJS("particles-js", {
      particles: {
        number: { value: 55, density: { enable: true, value_area: 800 } },
        color: { value: "#e65100" },
        shape: { type: "circle" },
        opacity: { value: 0.35, random: true },
        size: { value: 3, random: true },
        line_linked: {
          enable: true,
          distance: 140,
          color: "#ffb74d",
          opacity: 0.25,
          width: 1
        },
        move: { enable: true, speed: 1.2, out_mode: "out" }
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: { enable: true, mode: "grab" },
          onclick: { enable: true, mode: "push" },
          resize: true
        },
        modes: {
          grab: { distance: 160, line_linked: { opacity: 0.5 } },
          push: { particles_nb: 3 }
        }
      },
      retina_detect: true
    });
  } else {
    console.warn("particles.js could not be loaded.");
  }

  if (window.VanillaTilt) {
    VanillaTilt.init(document.querySelectorAll(".food-card"), {
      max: 12,
      speed: 450,
      glare: true,
      "max-glare": 0.25,
      scale: 1.03
    });
  } else {
    console.warn("Vanilla Tilt could not be loaded.");
  }
}

initializeLibraryEffects();