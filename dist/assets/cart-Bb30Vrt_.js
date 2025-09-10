import{g as c}from"./utils-DTA1AWa-.js";/* empty css              */function e(){const r=c("so-cart"),a=document.querySelector(".product-list");if(!r.length){a.innerHTML="<p> Your cart is empty </p>";return}const t=r.map(s);a.innerHTML=t.join("")}function s(r){return`<li class='cart-card divider'>
  <a href='#' class='cart-card__image'>
    <img
      src='${r.Image}'
      alt='${r.Name}'
    />
  </a>
  <a href='#'>
    <h2 class='card__name'>${r.Name}</h2>
  </a>
  <p class='cart-card__color'>${r.Colors[0].ColorName}</p>
  <p class='cart-card__quantity'>qty: 1</p>
  <p class='cart-card__price'>$${r.FinalPrice}</p>
</li>`}e();
