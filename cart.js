window.addEventListener("load", function () {
  var container = document.getElementById("cartContainer");
  var totalDiv = document.getElementById("cartTotal");
  var searchInput = document.getElementById("Search");

  var allCart = getCart().slice();

  function updateTotal() {
    var total = 0;
    var cart = getCart();
    for (var i = 0; i < cart.length; i++) {
      total += cart[i].price * cart[i].quantity;
    }
    totalDiv.textContent = "Total: $" + total.toFixed(2);
  }

  function renderCartList(list) {
    if (!list || list.length === 0) {
      showEmptyMessage(container, "Your cart is empty");
      totalDiv.textContent = "Total: $0.00";
      return;
    }

    container.innerHTML = "";

    for (var i = 0; i < list.length; i++) {
      (function(p){
        var base = createProductCardBase(p);
        base.priceElement.textContent = "$" + p.price + " each";

        var itemTotal = document.createElement("p");
        itemTotal.className = "item-total";
        itemTotal.textContent = "Subtotal: $" + (p.price * p.quantity).toFixed(2);

        var qtyDiv = document.createElement("div");
        qtyDiv.className = "quantity-controls";

        var decBtn = document.createElement("button");
        decBtn.textContent = "-";

        var qtySpan = document.createElement("span");
        qtySpan.textContent = p.quantity;

        var incBtn = document.createElement("button");
        incBtn.textContent = "+";

        qtyDiv.appendChild(decBtn);
        qtyDiv.appendChild(qtySpan);
        qtyDiv.appendChild(incBtn);

        base.description.appendChild(qtyDiv);
        base.description.appendChild(itemTotal);

        var loveBtn = document.createElement("button");
        loveBtn.innerHTML = "🤍";
        base.actions.appendChild(loveBtn);

        incBtn.addEventListener("click", function () {
          var c = getCart();
          for (var j = 0; j < c.length; j++) {
            if (c[j].id === p.id) { c[j].quantity += 1; break; }
          }
          saveCart(c);
          allCart = getCart().slice();
          applySearchAndRender();
        });

        decBtn.addEventListener("click", function () {
          var c = getCart();
          for (var j = 0; j < c.length; j++) {
            if (c[j].id === p.id) {
              c[j].quantity -= 1;
              if (c[j].quantity <= 0) c.splice(j,1);
              break;
            }
          }
          saveCart(c);
          allCart = getCart().slice();
          applySearchAndRender();
        });

        loveBtn.addEventListener("click", function () {
          addProductToFavorites(p);
        });

        container.appendChild(base.card);
      })(list[i]);
    }

    updateTotal();
  }

  function applySearchAndRender() {
    var cart = allCart.slice();
    var text = (searchInput && searchInput.value || "").toLowerCase().trim();
    if (!text) {
      renderCartList(cart);
      return;
    }
    var filtered = [];
    for (var i = 0; i < cart.length; i++) {
      var p = cart[i];
      if (p.name && p.name.toLowerCase().includes(text)) {
        filtered.push(p);
      }
    }
    renderCartList(filtered);
  }

  if (searchInput) {
    searchInput.addEventListener("input", applySearchAndRender);
  }

  applySearchAndRender();
});

