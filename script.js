// 7.3 Практика
    // Задача 1

const customers1 = [
    {name: 'Jonh', city: 'London'},
    {name: 'Maria', city: 'Berlin'}
]

const customers2 = [
    {name: 'Peter', city: 'Paris'},
    {name: 'Anna', city: 'Madrid'}
]

 const customers = [...customers1, ...customers2]


const customers3 = customers.map((custom, index) => {
    return {...custom, 
        id: 101 + index}
})

console.log(customers3)

    // Задача 2

const orders = [
    {id: 1, email: 'user1@mail.com', isActive: true},
    {id: 2, email: 'user2@mail.com', isActive: false},
    {id: 3, email: 'user3@mail.com', isActive: true}
]

const ordersEmail = orders.filter((order) => 
    {return order.isActive})
.map((order) => 
    {return order.email})

console.log(ordersEmail)

    // Задача 3

const products = [
    {title: 'Laptop', price: 1000},
    {title: 'Phone', price: 600}
]

const productsW = products.map((product) => `Товар: ${product.title} - Цена: ${product.price}`)

console.log(productsW)

    // Задача 4

const clients = [
    {name: 'Lena', balance: 900},
    {name: 'Dima', balance: 2000},
    {name: 'Max', balance: 1500}
]

const clientsVIP = clients.map((client) => {
    return {
        ...client,
        isVIP: client.balance >= 1500
    }
})

console.log(clientsVIP)

    // Задача 5

const items = [
    {title: 'Backpack', inStock: true, price: 40},
    {title: 'Shoes', inStock: false, price: 80},
    {title: 'Watch', inStock: true, price: 120},

]

const itemsFilt = items.filter((item) => item.inStock === true && item.price < 100)
.map((item) => item.title)

console.log(itemsFilt)

    // Задача 6

const orders2 = [
    {id: 1, status: 'pending'},
    {id: 2, status: 'delivered'},
    {id: 3, status: 'pending'},
    {id: 4, status: 'cancelled'},
    {id: 5, status: 'delivered'},
]

const ordersFilt = orders2.reduce((acc, order) => {
    if (!acc[order.status]) {
        acc[order.status] = []
    }
    acc[order.status].push(order)
    return acc
}, {})

console.log(ordersFilt)


    // Задача 7

const product = [
    {name: 'Laptop', category: 'electronics'},
    {name: 'Shirt', category: 'clothing'},
    {name: 'Phone', category: 'electronics'},
    {name: 'Pants', category: 'clothing'},
    {name: 'Blander', category: 'home'},
]

const productRed = product.reduce((acc, prod) => {
    if (!acc[prod.category]) {
        acc[prod.category] = 0
    }
    acc[prod.category]++
    return acc
}, {})

console.log(productRed)