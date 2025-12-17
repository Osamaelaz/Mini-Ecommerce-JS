function getCart() {
  var c = localStorage.getItem("cart");
  return c ? JSON.parse(c) : [];
}

function saveCart(arr) {
  localStorage.setItem("cart", JSON.stringify(arr));
}

function getFavorites() {
  var fav = localStorage.getItem("favorites");
  return fav ? JSON.parse(fav) : [];
}

function saveFavorites(arr) {
  localStorage.setItem("favorites", JSON.stringify(arr));
}

function addProductToCart(product) {
  var cart = getCart();
  var found = false;
  var i;
  for (i = 0; i < cart.length; i++) {
    if (cart[i].id === product.id) {
      cart[i].quantity += 1;
      found = true;
      break;
    }
  }
  if (!found) {
    var item = {
      id: product.id,
      name: product.name,
      title: product.title,
      description: product.description,
      price: product.price,
      image: product.image,
      quantity: 1
    };
    cart.push(item);
  }
  saveCart(cart);
  alert("Item added to cart");
}

function addProductToFavorites(product) {
  var fav = getFavorites();
  var exists = false;
  var i;
  for (i = 0; i < fav.length; i++) {
    if (fav[i].id === product.id) {
      exists = true;
      break;
    }
  }
  if (exists) {
    alert("Item already in favorites");
    return;
  }

  var favoriteItem = {
    id: product.id,
    name: product.name,
    title: product.title,
    description: product.description,
    price: product.price,
    image: product.image
  };

  fav.push(favoriteItem);
  saveFavorites(fav);
  alert("Item added to favorites");
}
