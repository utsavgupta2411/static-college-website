function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let password = document.getElementById("password").value;

    // Regular Expressions
    let namePattern = /^[A-Za-z]+$/;
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let phonePattern = /^[0-9]{10}$/;

    // Name Validation
    if (name.length < 5) {
        alert("Name must be at least 5 characters long.");
        return false;
    }
    if (!namePattern.test(name)) {
        alert("Name should contain only alphabets.");
        return false;
    }

    // Email Validation
    if (!emailPattern.test(email)) {
        alert("Invalid email format.");
        return false;
    }

    // Phone Validation
    if (!phonePattern.test(phone)) {
        alert("Phone number must contain exactly 10 digits.");
        return false;
    }

    // Password Validation
    if (password.length < 6) {
        alert("Password must be at least 6 characters long.");
        return false;
    }

    return true; // All validations passed
}


const books = [
    {
        title: "Programming in C",
        author: "Yashavant Kanetkar",
        publication: "BPB Publications",
        price: 395,
        icon: "images/programming-with-c.jpg"
    },
    {
        title: "Programming with Java",
        author: "E.Balagurusamy",
        publication: "LDS MARKETING",
        price: 742,
        icon: "images/programming-with-java.webp"
    },
    {
        title: "Beginning Python",
        author: "Magnus Lie Hetland",
        publication: "Apress Berkeley, CA",
        price: 650,
        icon: "images/python.jfif"
    }
]

function generateBookTableRows(bookList) {
    let htmlOutput = '';
    bookList.forEach(book => {
        htmlOutput += `
            <tr>
                <td class="book-cover"><img src="${book.icon}" width=80></td>
                <td class="book-details">
                    <table>
                        <tr>
                            <th>Book:</th>
                            <td>${book.title}</td>
                        </tr>
                        <tr>
                            <th>Author:</th>
                            <td>${book.author}</td>
                        </tr>
                        <tr>
                            <th>Publication:</th>
                            <td>${book.publication}</td>
                        </tr>
                    </table>
                </td>
                <td class="book-price">${book.price} Rs/-</td>
                <td class="add-to-cart"><a onclick="addToCart('${book.title}')"><img src="images/OIP.webp" width=80></a></td>
            </tr>
        `;
    });

    return htmlOutput;
}

function getBookList() {
    const tableBody = document.getElementById('book-list-body');
    tableBody.innerHTML = generateBookTableRows(books);
}

let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
function saveCart() {
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
}

function addToCart(bookTitle) {
    if (cart.find(item => item.title === bookTitle)) {
        cart.find(item => item.title === bookTitle).count += 1;
    }
    else {
        var price = books.find(item => item.title === bookTitle).price;

        cart.push({
            title: bookTitle,
            price: price,
            count: 1
        });
    }
    saveCart();
    alert(`${bookTitle} added to cart!`);
}

function generateCartTableRows(cartList) {
    let total = 0;
    let htmlOutput = '';
    if (cartList.length === 0) {
        htmlOutput += `
            <tr>
                <td colspan="4" style="text-align: center;">Your cart is empty.</td>
            </tr>
        `;
    }
    else {
        cartList.forEach(book => {
            total += book.price * book.count;

            htmlOutput += `

            <tr>
                <td>${book.title}</td>
                <td>${book.price} RS/-</td>
                <td>${book.count} </td>
                <td>${book.price * book.count} Rs/-</td>
            </tr>
        `;
        });

        htmlOutput += `
        <tr class="total">
            <td colspan="3">Total Amount</td>
            <td>${total} Rs/-</td>
        </tr>
    `;
    }

    return htmlOutput;
}


function getCartList() {
    const tableBody = document.getElementById('cart-table-body');
    tableBody.innerHTML = generateCartTableRows(cart);
}

function clearCart() {
    cart = [];
    saveCart();
    getCartList();
}