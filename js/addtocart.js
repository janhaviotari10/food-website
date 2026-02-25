var user = localStorage.getItem("user");
var pass = localStorage.getItem("pass");
var email = localStorage.getItem("email");


console.log(user);
loginbody = document.getElementById("login-body");
let data = `
<h3>Profile</h3>
<img src="../images/pngegg.png" width="50%" height="30%">
<br>
<p>
UserName : <span>${user}</span>
<br>
Password : <span>${pass}</span>
<br>
Email : <span>${email}</span>
</p>`;
loginbody.innerHTML = data;

const searchfun = () => {
  let filter = document.getElementById("myInput").value.toUpperCase();
  let mytable = document.getElementById("mytable");
  let tr = mytable.getElementsByTagName("tr");
  for (var i = 0; i < tr.length; i++) {
    let td = tr[i].getElementsByTagName("td")[1];
    if (td) {
      let textvalue = td.textContent || td.innerHTML;
      if (textvalue.toUpperCase().indexOf(filter) > -1) {
        tr[i].style.display = "";
      } else {
        tr[i].style.display = "none";
      }
    }
  }
};
function gotocart() {
  location.href = "cart.html";
}

function closebox() {
  searchForm.classList.remove("active");
  blur.classList.remove("active");
  blur3.classList.remove("active");
  blur1.classList.remove("active");
  blur2.classList.remove("active");
  shoppingCart.classList.remove("active");
  loginForm.classList.remove("active");
  navbar.classList.remove("active");
}

function clearbox() {
  localStorage.clear();
  update_cart();
}

function addtocart(pimg, pname, price) {
  let cart = localStorage.getItem("cart");
  if (cart == null) {
    let products = [];
    let product = {
      productImg: pimg,
      productName: pname,
      productQuantity: 1,
      productPrice: price,
    };
    products.push(product);
    localStorage.setItem("cart", JSON.stringify(products));
    console.log("Product added");
  } else {
    let pcart = JSON.parse(cart);

    let oldproduct = pcart.find((item) => item.productImg == pimg);
    if (oldproduct) {
      oldproduct.productQuantity = oldproduct.productQuantity + 1;
      pcart.map((item) => {
        if (item.productImg === oldproduct.productImg) {
          item.productQuantity = oldproduct.productQuantity;
        }
      });
      localStorage.setItem("cart", JSON.stringify(pcart));
      console.log("Product quantity increase");
    } else {
      let product = {
        productImg: pimg,
        productName: pname,
        productQuantity: 1,
        productPrice: price,
      };
      pcart.push(product);
      localStorage.setItem("cart", JSON.stringify(pcart));
      console.log("Product added");
    }
  }
  update_cart();
}

function update_cart() {
  let cartString = localStorage.getItem("cart");
  let cart = JSON.parse(cartString);
  if (cart == null || cart.length == 0) {
    console.log("cart is empty");
    $(".cart-items").html("(0)");
    $(".cart-body").html("<h3>Cart does not have any items<h3>");
    $(".checkout-btn").addClass("disabled");
  } else {
    //there is some in cart to show
    console.log(cart);
    $(".cart-items").html(`(${cart.length})`);
    let table = `
        <table class='table'>
        <thread class='thread-light'>
        <tr>
        <th></th>
        <th>Item Name</th>
        <th>Price</th>
        <th>Quantity</th>
        <th>Total Price</th>
        <th>Action</th>


        
        
        </tr>

        </thread>
        `;
    let totalprice = 0;
    cart.map((item) => {
      table += `
            <tr>
                <td class="td1"> <img src="${item.productImg}" height="100%" width="100%"> </td>
                <td> ${item.productName} </td>
                <td> ${item.productPrice} </td>
                <td> <i class="fas fa-plus-circle" onclick="incproduct('${item.productImg
        }')"></i>${item.productQuantity
        }<i class="fas fa-minus-circle" onclick="decproduct('${item.productImg
        }')"></i></td>
                <td> ${item.productQuantity * item.productPrice} </td>
                <td><i class="fas fa-trash" onclick="deletefromcart('${item.productImg
        }')"></i></td>
            </tr>`;

      totalprice += item.productPrice * item.productQuantity;
    });

    table =
      table +
      `
        <tr><td colspan='6'><b style="font-size:2rem; text-align:right">Total Price: ${totalprice}</b> </td></tr>
        <table>`;

    $(".cart-body").html(table);
  }
}

function deletefromcart(deleteImg) {
  let cart = JSON.parse(localStorage.getItem("cart"));

  let newcart = cart.filter((item) => item.productImg != deleteImg);
  localStorage.setItem("cart", JSON.stringify(newcart));
  update_cart();
}

function incproduct(incImg) {
  let pcart = JSON.parse(localStorage.getItem("cart"));

  let oldproduct = pcart.find((item) => item.productImg == incImg);
  if (oldproduct) {
    oldproduct.productQuantity = oldproduct.productQuantity + 1;
    pcart.map((item) => {
      if (item.productImg === oldproduct.productImg) {
        item.productQuantity = oldproduct.productQuantity;
      }
    });
    localStorage.setItem("cart", JSON.stringify(pcart));
    console.log("Product quantity increase");
    update_cart();
  }
}

function decproduct(incImg) {
  let pcart = JSON.parse(localStorage.getItem("cart"));

  let oldproduct = pcart.find((item) => item.productImg == incImg);
  if (oldproduct) {
    oldproduct.productQuantity = oldproduct.productQuantity - 1;
    if (oldproduct.productQuantity == 0) {
      let pcart = cart.filter((item) => item.productImg != deleteImg);
    }
    localStorage.setItem("cart", JSON.stringify(pcart));
    update_cart();
  }
}

$(document).onpageload(function () {
  update_cart();
});
