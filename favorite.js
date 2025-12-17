window.addEventListener("load", function () {
  var container = document.getElementById("favoritesContainer");
  var searchInput = document.getElementById("Search");

  function removeFromFavorites(id) {
    var fav = getFavorites();
    var filtered = [];
    for (var i = 0; i < fav.length; i++) {
      if (fav[i].id !== id) filtered.push(fav[i]);
    }
    saveFavorites(filtered);
  }

  function renderFavoritesList(list) {
    if (!list || list.length === 0) {
      showEmptyMessage(container, "No favorites yet. Go to Shop and click the heart ♥");
      return;
    }
    container.innerHTML = "";
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      var base = createProductCardBase(p);

      var addToCartBtn = document.createElement("button");
      addToCartBtn.textContent = "Add to Cart";

      var removeBtn = document.createElement("button");
      removeBtn.textContent = "Remove";

      base.actions.appendChild(addToCartBtn);
      base.actions.appendChild(removeBtn);

      (function(prod){
        addToCartBtn.addEventListener("click", function () {
          addProductToCart(prod);
        });
        removeBtn.addEventListener("click", function () {
          removeFromFavorites(prod.id);
          applySearchAndRender();
        });
      })(p);

      container.appendChild(base.card);
    }
  }

  function applySearchAndRender() {
    var fav = getFavorites();
    if (!searchInput) {
      renderFavoritesList(fav);
      return;
    }
    var text = (searchInput.value || "").toLowerCase();
    if (!text) {
      renderFavoritesList(fav);
      return;
    }
    var filtered = [];
    for (var i = 0; i < fav.length; i++) {
      var p = fav[i];
      if (
        (p.name && p.name.toLowerCase().includes(text))) {
        filtered.push(p);
      }
    }
    renderFavoritesList(filtered);
  }

  if (searchInput) {
    searchInput.addEventListener("keydown", function () {
      setTimeout(function () {
        applySearchAndRender();
      }, 0);
    });
  }

  applySearchAndRender();
});
