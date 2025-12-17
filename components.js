function createProductCardBase(product) {
  var card = document.createElement("div");
  card.className = "product-card";

  var imageDiv = document.createElement("div");
  imageDiv.className = "product-image";
  var img = document.createElement("img");
  img.src = product.image;
  img.alt = product.name;
  imageDiv.appendChild(img);

  var description = document.createElement("div");
  description.className = "product-info";

  var headDesc = document.createElement("h2");
  headDesc.textContent = product.title;

  var parDesc = document.createElement("p");
  parDesc.textContent = product.description;

  var price = document.createElement("p");
  price.className = "price";
  price.textContent = "$" + product.price;

  description.appendChild(headDesc);
  description.appendChild(parDesc);
  description.appendChild(price);

  var actions = document.createElement("div");
  actions.className = "product-actions";

  card.appendChild(imageDiv);
  card.appendChild(description);
  card.appendChild(actions);

  return {
    card: card,
    description: description,
    priceElement: price,
    actions: actions
  };
}

function showEmptyMessage(container, text) {
  container.innerHTML = "";
  var msg = document.createElement("h2");
  msg.textContent = text;
  msg.style.cssText =
    `text-align:center;
    grid-column:1/-1;
    color:#555;
    font-size:22px;
    margin-top:20px;`;
  container.appendChild(msg);
}
