const cartList = document.getElementById("cart-list");

const totalPriceText = document.getElementById("total-price");

const addCartButtons =
  document.querySelectorAll(".add-cart-btn");

let totalPrice = 0;

addCartButtons.forEach(function (button) {

  button.addEventListener("click", function () {

    const name = button.dataset.name;

    const price =
      Number(button.dataset.price);

    const li =
      document.createElement("li");

    li.innerHTML = `
      ${name} - ${price}원
      <button class="delete-btn">삭제</button>
    `;

    cartList.appendChild(li);

    totalPrice += price;

    totalPriceText.innerText =
      `총 금액: ${totalPrice}원`;

    const deleteBtn =
      li.querySelector(".delete-btn");

    deleteBtn.addEventListener(
      "click",
      function () {

        li.remove();

        totalPrice -= price;

        totalPriceText.innerText =
          `총 금액: ${totalPrice}원`;

      }
    );

  });

});