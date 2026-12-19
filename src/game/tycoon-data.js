// Capy Tycoon tables that never change: shirts for sale and the shop theme each rebirth switches to.

export const SHIRTS = [
  { id: 'plain', vi: 'Áo thường', en: 'Plain Tee', price: 1000, x: 1.5 },
  { id: 'pink', vi: 'Áo hồng', en: 'Pink Tee', price: 5000, x: 2 },
  { id: 'dots', vi: 'Áo đốm', en: 'Polka Dot Tee', price: 15000, x: 2.5 },
  { id: 'flower', vi: 'Áo hoa', en: 'Flower Shirt', price: 40000, x: 3 },
  { id: 'stripe', vi: 'Áo sọc kẹo', en: 'Candy Stripe Tee', price: 100000, x: 4 },
  { id: 'rainbow', vi: 'Áo cầu vồng', en: 'Rainbow Tee', price: 250000, x: 5 }
];

export const THEMES = [
  { k: 'tea', vi: 'Trà Sữa', en: 'Milk Tea', sign: '🧋 CAPY TRÀ SỮA', aw: ['#ff7aa8', '#ffffff'], wall: '#ffe6f0', trim: '#ff9bb8', tile: '#f0bfce', gate: ['Cổng Topping x2', 'Topping Gate x2', 'x2 Topping'],
    m: [['Máy Trà Sữa', 'Milk Tea Machine', '#ffb3cf', '#e8c8a8'], ['Máy Khoai Môn', 'Taro Machine', '#c9a2ff', '#c9a2ff'], ['Máy Xoài', 'Mango Machine', '#ffd36e', '#ffd36e'], ['Máy Đường Đen', 'Brown Sugar Machine', '#b07a4a', '#b88a5c'], ['Máy Matcha', 'Matcha Machine', '#9ad27a', '#b5e08f'], ['Máy Cầu Vồng', 'Rainbow Machine', '#ff9bb8', 'rainbow']] },
  { k: 'burger', vi: 'Burger', en: 'Burger', sign: '🍔 CAPY BURGER', aw: ['#e8475a', '#ffd36e'], wall: '#fff0d6', trim: '#e8475a', tile: '#f7d9a0', gate: ['Cổng Phô Mai x2', 'Cheese Gate x2', 'x2 Phô Mai'],
    m: [['Burger Bò', 'Beef Burger', '#e8475a', '#6b3a22'], ['Burger Gà', 'Chicken Burger', '#ffad42', '#d9a066'], ['Burger Tôm', 'Shrimp Burger', '#ff9b7a', '#ff8a6a'], ['Burger Bò Kép', 'Double Beef', '#8b5a3c', '#4a2a18'], ['Burger Rau', 'Veggie Burger', '#7ed08a', '#4fae66'], ['Burger Cầu Vồng', 'Rainbow Burger', '#ff9bb8', 'rainbow']] },
  { k: 'ice', vi: 'Kem', en: 'Ice Cream', sign: '🍦 CAPY KEM', aw: ['#8fd0ff', '#ffffff'], wall: '#e6f6ff', trim: '#5fb8e8', tile: '#c4e6f7', gate: ['Cổng Cherry x2', 'Cherry Gate x2', 'x2 Cherry'],
    m: [['Kem Vani', 'Vanilla', '#fff3c4', '#fff6dc'], ['Kem Dâu', 'Strawberry', '#ff9bb8', '#ff9bb8'], ['Kem Socola', 'Chocolate', '#8b5a3c', '#7a4a2a'], ['Kem Matcha', 'Matcha', '#9ad27a', '#a8dc8a'], ['Kem Khoai Môn', 'Taro', '#c9a2ff', '#c9a2ff'], ['Kem Cầu Vồng', 'Rainbow', '#8fd0ff', 'rainbow']] },
  { k: 'donut', vi: 'Donut', en: 'Donut', sign: '🍩 CAPY DONUT', aw: ['#ff9bb8', '#c08050'], wall: '#fbe9dc', trim: '#c08050', tile: '#f5c6d4', gate: ['Cổng Cốm Màu x2', 'Sprinkle Gate x2', 'x2 Cốm Màu'],
    m: [['Donut Đường', 'Glazed Donut', '#fff3c4', '#fff6dc'], ['Donut Dâu', 'Strawberry Donut', '#ff9bb8', '#ff9bb8'], ['Donut Socola', 'Choco Donut', '#8b5a3c', '#6b3a22'], ['Donut Việt Quất', 'Blueberry Donut', '#8fa8ff', '#7d8ff0'], ['Donut Matcha', 'Matcha Donut', '#9ad27a', '#a8dc8a'], ['Donut Cầu Vồng', 'Rainbow Donut', '#b48cff', 'rainbow']] },
  { k: 'pizza', vi: 'Pizza', en: 'Pizza', sign: '🍕 CAPY PIZZA', aw: ['#4fae66', '#ffffff'], wall: '#fff3e0', trim: '#e8475a', tile: '#e8cfa6', gate: ['Cổng Xúc Xích x2', 'Pepperoni Gate x2', 'x2 Xúc Xích'],
    m: [['Pizza Phô Mai', 'Cheese Pizza', '#ffd36e', '#ffd36e'], ['Pizza Cà Chua', 'Tomato Pizza', '#e8475a', '#e8475a'], ['Pizza Rau Củ', 'Veggie Pizza', '#7ed08a', '#7ed08a'], ['Pizza Hải Sản', 'Seafood Pizza', '#ff9b7a', '#ff9b7a'], ['Pizza Nấm', 'Mushroom Pizza', '#c8a27a', '#c8a27a'], ['Pizza Cầu Vồng', 'Rainbow Pizza', '#ff9bb8', 'rainbow']] },
  { k: 'sushi', vi: 'Sushi', en: 'Sushi', sign: '🍣 CAPY SUSHI', aw: ['#e8475a', '#fff8ec'], wall: '#f3efe6', trim: '#3b2a52', tile: '#d6e6c4', gate: ['Cổng Trứng Cá x2', 'Roe Gate x2', 'x2 Trứng Cá'],
    m: [['Sushi Trứng', 'Egg Sushi', '#ffe14a', '#ffe14a'], ['Sushi Cá Hồi', 'Salmon Sushi', '#ff9b7a', '#ff9b7a'], ['Sushi Tôm', 'Shrimp Sushi', '#ffb3a0', '#ffb3a0'], ['Sushi Cá Ngừ', 'Tuna Sushi', '#e8475a', '#d93a50'], ['Sushi Lươn', 'Eel Sushi', '#8b5a3c', '#7a4a2a'], ['Sushi Cầu Vồng', 'Rainbow Sushi', '#5fb8e8', 'rainbow']] }
];
