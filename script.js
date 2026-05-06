
let products = [];
let editIndex = -1;

function addProduct() {
    const nameInput = document.getElementById('name');
    const qtyInput = document.getElementById('quantity');
    const priceInput = document.getElementById('price');
    const addBtn = document.querySelector('button[onclick="addProduct()"]');

    const name = nameInput.value.trim();
    const quantity = parseInt(qtyInput.value);
    const price = parseFloat(priceInput.value);

    if (!name  isNaN(quantity)  isNaN(price)) {
        alert("Заповніть всі поля!");
        return;
    }

    if (editIndex === -1) {
        
        const duplicate = products.find(p => p.name.toLowerCase() === name.toLowerCase());
        if (duplicate) {
            duplicate.quantity += quantity;
        } else {
            products.push({ name, quantity, price });
        }
    } else {
        
        products[editIndex] = { name, quantity, price };
        editIndex = -1; 
        addBtn.innerText = "Додати товар"; 
        addBtn.style.backgroundColor = ""; 
    }

    renderProducts();
    
    
    nameInput.value = '';
    qtyInput.value = '';
    priceInput.value = '';
}

function startEdit(index) {
    editIndex = index;
    const product = products[index];

    
    document.getElementById('name').value = product.name;
    document.getElementById('quantity').value = product.quantity;
    document.getElementById('price').value = product.price;

    
    const addBtn = document.querySelector('button[onclick="addProduct()"]');
    addBtn.innerText = "Зберегти зміни";
    addBtn.style.backgroundColor = "#10B981"; 

    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteProduct(index) {
    if (confirm("Ви впевнені, що хочете видалити цей товар?")) {
        products.splice(index, 1);
        renderProducts();
    }
}

function renderProducts() {
    const list = document.getElementById('productList');
    list.innerHTML = '';
    let total = 0;

    products.forEach((p, i) => {
        const sum = p.quantity * p.price;
        total += sum;
        list.innerHTML += `
            <tr>
                <td>${p.name}</td>
                <td>${p.quantity}</td>
                <td>${sum.toFixed(2)} грн</td>
                <td>
                    <button class="btn-edit" onclick="startEdit(${i})">Ред.</button>
                    <button class="btn-delete" onclick="deleteProduct(${i})">Видалити</button>
                </td>
            </tr>
        `;
    });
    document.getElementById('totalValue').innerText = total.toFixed(2);
}

