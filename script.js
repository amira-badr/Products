let products = JSON.parse(localStorage.getItem('products')) || [];
let editIndex = null;

const titleInput = document.getElementById('title');
const imageInput = document.getElementById('image');
const descriptionInput = document.getElementById('description');
const priceInput = document.getElementById('price');
const addBtn = document.getElementById('addBtn');
const updateBtn = document.getElementById('updateBtn');
const productList = document.getElementById('productList');

// عرض المنتجات
function displayProducts() {
  productList.innerHTML = '';
  products.forEach((product, index) => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <img src="${product.image}" alt="${product.title}">
      <h4>${product.title}</h4>
      <p>${product.description}</p>
      <p>Price: $${product.price}</p>
      <button onclick="editProduct(${index})">تعديل</button>
      <button onclick="deleteProduct(${index})">حذف</button>
    `;
    productList.appendChild(div);
  });
}
addBtn.addEventListener('click', () => {
  const product = {
    title: titleInput.value,
    image: imageInput.value,
    description: descriptionInput.value,
    price: priceInput.value
  };
  
  if (!product.title || !product.image || !product.description || !product.price) {
    alert('من فضلك اكمل كل الحقول');
    return;
  }

  products.push(product);
  localStorage.setItem('products', JSON.stringify(products));
  clearForm();
  displayProducts();
});

// حذف منتج
function deleteProduct(index) {
  products.splice(index, 1);
  localStorage.setItem('products', JSON.stringify(products));
  displayProducts();
}

// تعديل منتج
function editProduct(index) {
  const product = products[index];
  titleInput.value = product.title;
  imageInput.value = product.image;
  descriptionInput.value = product.description;
  priceInput.value = product.price;

  editIndex = index;
  addBtn.style.display = 'none';
  updateBtn.style.display = 'inline';
}

// تحديث المنتج
updateBtn.addEventListener('click', () => {
  products[editIndex] = {
    title: titleInput.value,
    image: imageInput.value,
    description: descriptionInput.value,
    price: priceInput.value
  };
  localStorage.setItem('products', JSON.stringify(products));
  clearForm();
  displayProducts();
  addBtn.style.display = 'inline';
  updateBtn.style.display = 'none';
});

// تنظيف الحقول
function clearForm() {
  titleInput.value = '';
  imageInput.value = '';
  descriptionInput.value = '';
  priceInput.value = '';
  editIndex = null;
}

// عرض المنتجات أول مرة
displayProducts();
