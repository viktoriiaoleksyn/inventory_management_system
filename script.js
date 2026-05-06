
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

        
        if (!name || isNaN(quantity) || quantity <= 0 || isNaN(price) || price <= 0) {
            alert("Будь ласка, заповніть усі поля коректними значеннями!");
            return;
        }

        if (editIndex === -1) {
            const duplicate = products.find(p => p.name.toLowerCase() === name.toLowerCase());
            if (duplicate) {
                duplicate.quantity += quantity;
                alert("Товар вже існує. Кількість успішно додано до існуючого!");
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
        addBtn.style.backgroundColor = "green"; 
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function deleteProduct(index) {
        const productName = products[index].name;
        
        
        const userConfirmed = confirm(`Ви впевнені, що хочете видалити товар "${productName}"?`);

        if (userConfirmed) {
            products.splice(index, 1);
            renderProducts();
        }
    }

    function renderProducts() {
        const productList = document.getElementById('productList');
        const totalValueSpan = document.getElementById('totalValue');
        
        if (!productList) return; 

        productList.innerHTML = '';
        let totalWarehouseValue = 0;

        if (products.length === 0) {
            productList.innerHTML = `
                <tr>
                    <td colspan="4" style="text-align: center;">Склад порожній. Додайте перший товар.</td>
                </tr>
            `;
        } else {
            products.forEach((product, index) => {
                const productTotal = product.quantity * product.price;
                totalWarehouseValue += productTotal; 

                productList.innerHTML += `
                    <tr>
                        <td>
                            <div class="product-name"><strong>${product.name}</strong></div>
                            <div class="product-meta">Ціна: ${product.price.toFixed(2)} грн</div>
                        </td>
                        <td>${product.quantity}</td>
                        <td><strong>${productTotal.toFixed(2)} грн</strong></td>
                        <td>
                            <div class="action-buttons">
                                <button onclick="startEdit(${index})">Ред.</button>
                                <button style="color: red;" onclick="deleteProduct(${index})">Видалити</button>
                            </div>
                        </td>
                    </tr>
                `;
            });
        }

        if (totalValueSpan) {
            totalValueSpan.innerText = totalWarehouseValue.toFixed(2);
        }
    }

    
    renderProducts();