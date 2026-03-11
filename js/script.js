let cart = []
let total = 0

const buttons = document.querySelectorAll(".pizza button")
const cartItems = document.getElementById("cart-items")
const totalElement = document.getElementById("total")
const clearButton = document.getElementById("clear-cart")

function renderCart(){

cartItems.innerHTML = ""

cart.forEach((item, index)=>{

const li = document.createElement("li")

li.innerHTML = `
${item.name} - R$ ${item.price}

<button class="remove" data-index="${index}">
X
</button>
`

cartItems.appendChild(li)

})

totalElement.innerText = total.toFixed(2)

}

buttons.forEach(button => {

button.addEventListener("click", ()=>{

const pizzaElement = button.parentElement

const name = pizzaElement.querySelector("h3").innerText

const priceText = pizzaElement.querySelector("span").innerText

const price = Number(priceText.replace("R$","").replace(",",".") )

cart.push({name, price})

total += price

renderCart()

})

})

cartItems.addEventListener("click", (event)=>{

if(event.target.classList.contains("remove")){

const index = event.target.dataset.index

total -= cart[index].price

cart.splice(index,1)

renderCart()

}

})

clearButton.addEventListener("click", ()=>{

cart = []
total = 0

renderCart()

})
const form = document.getElementById("order-form")

form.addEventListener("submit", function(event){

event.preventDefault()

if(cart.length === 0){

alert("Seu carrinho está vazio!")

return

}

const order = {

name: document.getElementById("name").value,

phone: document.getElementById("phone").value,

address: document.getElementById("address").value,

payment: document.getElementById("payment").value,

obs: document.getElementById("obs").value,

items: cart,

total: total

}
fetch("https://pizza-delivery-g4ak.onrender.com/pedido",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify(order)

})

.then(res => res.json())

.then(data => {

alert("Pedido enviado com sucesso!")

cart = []
total = 0

renderCart()

form.reset()

})

.catch(err => {

alert("Erro ao enviar pedido")

})

})
function limparPedidos() {
    fetch("https://pizza-delivery-g4ak.onrender.com/limpar-pedidos", {
        method: "DELETE"
    }) 
    .then(res => res.json())
    .then(() => {
        location.reload();
    });
}

