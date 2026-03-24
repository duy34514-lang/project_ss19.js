const products = [
  {
    id: 1,
    name: "Tai nghe Bluetooth TWS",
    price: 320000,
    image:
      "https://picsum.photos/seed/mp19-tws/1200/800",
    description: "Chống ồn nhẹ, pin 20h, kết nối ổn định.",
  },
  {
    id: 2,
    name: "Bàn phím cơ 87 phím",
    price: 790000,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=1200&q=60",
    description: "Switch blue, led trắng, gõ sướng tay.",
  },
  {
    id: 3,
    name: "Chuột không dây công thái học",
    price: 450000,
    image:
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=1200&q=60",
    description: "Thiết kế ergonomic, sạc USB-C.",
  },
  {
    id: 4,
    name: "USB 64GB",
    price: 120000,
    image:
      "https://picsum.photos/seed/mp19-usb/1200/800",
    description: "Nhỏ gọn, tốc độ đọc/ghi ổn định.",
  },
  {
    id: 5,
    name: "Đế tản nhiệt laptop",
    price: 210000,
    image:
      "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?auto=format&fit=crop&w=1200&q=60",
    description: "2 quạt gió, đỡ mỏi cổ tay.",
  },
  {
    id: 6,
    name: "Cáp sạc Type-C 1m",
    price: 80000,
    image:
      "https://picsum.photos/seed/mp19-cable/1200/800",
    description: "Bọc dù, hỗ trợ sạc nhanh.",
  },
];
const renderProducts = () => {
  let grid = document.querySelector("#products-grid");
  let data = products.map((P) => {
    return `
    <article class="card">
              <div class="card-img">
                <img
                  src="${P.image}"
                  alt="${P.name}"
                  loading="lazy"
                />
              </div>
              <div class="card-body">
                <h3 class="card-title">${P.name}</h3>
                <p class="card-desc">${P.description}</p>
                <div class="card-footer">
                  <div class="price">${P.price} VNĐ</div>
                  <button class="btn btn-primary" onclick="handlAddShop(${P.id})">Thêm vào giỏ</button>
                </div>
              </div>
            </article>`;
  });
  grid.innerHTML = data.join(""); 
}
renderProducts();

const handlAddShop = (i) => {
  let shopingProduct = JSON.parse(localStorage.getItem("product")) || [];
  let check = shopingProduct.findIndex((p) => p.id == i);
  if (check !== -1) {
    shopingProduct[check].quantity++;
  } else {
    let newProductShop = {
      id: i,
      quantity: 1
    }
    shopingProduct.push(newProductShop);
  }
  localStorage.setItem("product", JSON.stringify(shopingProduct));
  renderListInShop();
}

const renderListInShop = () => {
  let dragon = document.querySelector("#cart-empty");
  let tableListProduct = document.querySelector("#cart-tbody");
  let shopingProduct = JSON.parse(localStorage.getItem("product")) || [];
  let temp = shopingProduct.map((p , index) => {
    let i = products.findIndex((e) => e.id == p.id);
    return `
    <tr>
                  <td>${products[i].name}</td>
                  <td class="right">${products[i].price}</td>
                  <td class="center">${p.quantity}</td>
                  <td class="right">${products[i].price * p.quantity} VNĐ</td>
                  <td class="center" ><button onclick="handlDelete(${index})">Xóa</button> <button onclick="handldow(${index})">-</button> <button onclick="handlup(${index})">+</button></td>
              </tr>`;
  });
  if (shopingProduct.length === 0) {
    dragon.innerHTML = `
    <div class="empty-title">Không có sản phẩm</div>
            <div class="empty-subtitle">
              Danh sách sản phẩm hiện đang trống.
            </div>`;
    tableListProduct.innerHTML = "";
  } else {
    dragon.innerHTML = "";
    tableListProduct.innerHTML = temp.join("");
  }
}
const handlDelete = (i) => {
  let deleteListShoping = JSON.parse(localStorage.getItem("product"));
  deleteListShoping.splice(i, 1);
  localStorage.setItem("product", JSON.stringify(deleteListShoping));
  renderListInShop();
}
const handldow = (i) => {
  let quantitShoping = JSON.parse(localStorage.getItem("product"));
  if (quantitShoping[i].quantity == 1) {
    handlDelete(i);
    return;
  }
  quantitShoping[i].quantity -= 1;
  localStorage.setItem("product", JSON.stringify(quantitShoping));
  renderListInShop();
}
const handlup = (i) => {
  let quantitShoping = JSON.parse(localStorage.getItem("product"));
  quantitShoping[i].quantity += 1;
  localStorage.setItem("product", JSON.stringify(quantitShoping));
  renderListInShop();
}
renderListInShop();