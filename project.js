let cart = [];


// Add product to cart

function addToCart(name, price) {

    let product = {
        name: name,
        price: price
    };

    cart.push(product);

    document.getElementById("count").innerHTML = cart.length;

    alert(name + " به سبد خرید اضافه شد!");

}


// Show cart

function showCart() {

    let total = 0;

    let message = "محصولات سبد خرید:\n\n";

    for (let i = 0; i < cart.length; i++) {

        message += cart[i].name + " - " +
        cart[i].price + " تومان\n";

        total += cart[i].price;

    }

    if (cart.length == 0) {

        message = "سبد خرید شما خالی است!";

    }

    else {

        message += "\nمجموع قیمت: " + total + " تومان";

    }

    alert(message);

}


// Search products

function searchProduct() {

    let input = document.getElementById("searchInput").value;

    let products = document.querySelectorAll(".product");

    for (let i = 0; i < products.length; i++) {

        let name = products[i].querySelector("h3").innerText;

        if (name.includes(input)) {

            products[i].style.display = "block";

        }

        else {

            products[i].style.display = "none";

        }

    }

}
