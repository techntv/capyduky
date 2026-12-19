// Ghép Chiến Binh (merge battler): the board, battles and the values its screen reads.

export function installMerge() {
  // ---- Ghép Chiến Binh (merge battler) ----
  this.mTiers = [
    null,
    { name: 'Xanh lá', en: 'Green', color: '#8fe39a', dark: '#4fb36a', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: '', aura: '' },
    { name: 'Hồng', en: 'Pink', color: '#ff9bb8', dark: '#e0668e', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: '', aura: '' },
    { name: 'Xanh dương', en: 'Blue', color: '#8fd0ff', dark: '#4a98d6', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: '', aura: '' },
    { name: 'Tím', en: 'Purple', color: '#c9a8ff', dark: '#8a63d6', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: '', aura: '' },
    { name: 'Vàng', en: 'Gold', color: '#ffd86b', dark: '#d9a12b', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: '', aura: '' },
    { name: 'Đen', en: 'Black', color: '#3e3e4c', dark: '#24242e', eye: '#ffffff', stripes: 'M0 0', sc: '#ffffff', fx: '', aura: '' },
    { name: 'Đen sọc', en: 'Striped black', color: '#3e3e4c', dark: '#24242e', eye: '#ffffff', stripes: 'M3 2h1v7h-1zM6 2h1v7h-1zM9 3h1v5h-1z', sc: '#a3a3b8', fx: '', aura: '' },
    { name: 'San hô', en: 'Coral', color: '#ff8a7a', dark: '#d9574a', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: 'fx8', aura: '' },
    { name: 'Cam lửa', en: 'Flame orange', color: '#ffb86b', dark: '#e08a2b', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: 'fx9', aura: '' },
    { name: 'Bạc hà', en: 'Mint', color: '#7ff0d0', dark: '#3fbf9f', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: 'fx10', aura: '' },
    { name: 'Ngọc lam', en: 'Turquoise', color: '#6fe0ff', dark: '#2fa8d0', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: 'fx11', aura: '' },
    { name: 'Chàm', en: 'Indigo', color: '#8f9bff', dark: '#5560d6', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: 'fx12', aura: '' },
    { name: 'Hoa cà', en: 'Lilac', color: '#e0a8ff', dark: '#b06bd6', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: 'fx13', aura: '' },
    { name: 'Hồng ngọc', en: 'Ruby', color: '#ff5f8f', dark: '#c02f5f', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: 'fx14', aura: '' },
    { name: 'Lục bảo', en: 'Emerald', color: '#4fd68a', dark: '#249a5a', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: 'fx15', aura: 'aura15' },
    { name: 'Bạch kim', en: 'Platinum', color: '#eef2f8', dark: '#aab4c4', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: 'fx16', aura: 'aura16' },
    { name: 'Thiên hà', en: 'Galaxy', color: '#5a4fa0', dark: '#2e2766', eye: '#ffffff', stripes: 'M3 3h1v1h-1zM8 6h1v1h-1zM5 7h1v1h-1zM9 3h1v1h-1z', sc: '#ffffff', fx: 'fx17', aura: 'aura17' },
    { name: 'Cầu vồng', en: 'Rainbow', color: '#ffffff', dark: '#ece6f5', eye: '#3b2a52', stripes: 'M0 0', sc: '#ffffff', fx: '', aura: 'aura18', bcls: 'm-b18', scls: 'm-s18' }
  ];
  this.mMaxTier = this.mTiers.length - 1;
  this.mMonstersEn = ['Mud Slug', 'Poison Shroom', 'Spiky Crab', 'Stone Bat', 'Mist Ghost', 'Moss Snake', 'Ice Bear', 'Sand Giant', 'Baby Dragon', 'Shadow King', 'Sea Octopus', 'Haunted Tree', 'Fire Scorpion', 'Crystal Spider', 'Angry Snowman', 'Flying Shark', 'Iron Robot', 'Witch Cat', 'Fire Phoenix', 'Ancient Dragon God'];
  this.mMonsters = ['Sên Bùn', 'Nấm Độc', 'Cua Gai', 'Dơi Đá', 'Ma Sương', 'Rắn Rêu', 'Gấu Băng', 'Khổng Lồ Cát', 'Rồng Con', 'Vua Bóng Tối', 'Bạch Tuộc Biển', 'Cây Ma', 'Bọ Cạp Lửa', 'Nhện Pha Lê', 'Người Tuyết Giận', 'Cá Mập Bay', 'Robot Sắt', 'Mèo Phù Thuỷ', 'Phượng Hoàng Lửa', 'Rồng Thần Cổ Đại'];
  this.mShapes = [{"o": "M3 1h1v1h-1zM9 1h1v1h-1zM2 2h1v1h-1zM4 2h1v1h-1zM8 2h1v1h-1zM10 2h1v1h-1zM3 3h1v1h-1zM9 3h1v1h-1zM3 4h1v1h-1zM9 4h1v1h-1zM2 5h3v1h-3zM8 5h3v1h-3zM2 6h1v1h-1zM4 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM2 7h11v1h-11zM1 8h1v1h-1zM13 8h2v1h-2zM0 9h1v1h-1zM15 9h1v1h-1zM0 10h1v1h-1zM14 10h1v1h-1zM0 11h1v1h-1zM14 11h1v1h-1zM1 12h1v1h-1zM13 12h1v1h-1zM2 13h11v1h-11z", "c": "M2 8h11v1h-11zM1 9h2v1h-2zM5 9h10v1h-10zM1 10h13v1h-13zM2 11h10v1h-10zM13 11h1v1h-1z", "d": "M1 11h1v1h-1zM12 11h1v1h-1zM2 12h11v1h-11z", "w": "M3 6h1v1h-1zM9 6h1v1h-1zM3 9h2v1h-2z", "a": "M3 2h1v1h-1zM9 2h1v1h-1z"}, {"o": "M5 0h6v1h-6zM3 1h2v1h-2zM11 1h2v1h-2zM2 2h1v1h-1zM13 2h1v1h-1zM1 3h1v1h-1zM14 3h1v1h-1zM1 4h1v1h-1zM14 4h1v1h-1zM0 5h1v1h-1zM15 5h1v1h-1zM0 6h16v1h-16zM3 7h1v1h-1zM12 7h1v1h-1zM3 8h1v1h-1zM5 8h1v1h-1zM10 8h1v1h-1zM12 8h1v1h-1zM3 9h1v1h-1zM12 9h1v1h-1zM3 10h1v1h-1zM6 10h4v1h-4zM12 10h1v1h-1zM3 11h1v1h-1zM12 11h1v1h-1zM4 12h8v1h-8z", "c": "M5 1h5v1h-5zM3 2h2v1h-2zM7 2h6v1h-6zM2 3h7v1h-7zM11 3h3v1h-3zM2 4h12v1h-12zM1 5h3v1h-3zM6 5h7v1h-7zM14 5h1v1h-1z", "d": "M0 0", "w": "M10 1h1v1h-1zM5 2h2v1h-2zM9 3h2v1h-2zM4 5h2v1h-2zM13 5h1v1h-1zM4 7h8v1h-8zM4 8h1v1h-1zM6 8h4v1h-4zM11 8h1v1h-1zM4 9h8v1h-8zM4 10h2v1h-2zM10 10h2v1h-2zM4 11h8v1h-8z", "a": "M0 0"}, {"o": "M1 0h2v1h-2zM13 0h2v1h-2zM0 1h1v1h-1zM3 1h1v1h-1zM12 1h1v1h-1zM15 1h1v1h-1zM0 2h1v1h-1zM3 2h1v1h-1zM12 2h1v1h-1zM15 2h1v1h-1zM0 3h1v1h-1zM3 3h1v1h-1zM6 3h1v1h-1zM9 3h1v1h-1zM12 3h1v1h-1zM15 3h1v1h-1zM1 4h2v1h-2zM6 4h1v1h-1zM9 4h1v1h-1zM13 4h2v1h-2zM2 5h1v1h-1zM5 5h1v1h-1zM7 5h1v1h-1zM9 5h1v1h-1zM11 5h1v1h-1zM14 5h1v1h-1zM2 6h12v1h-12zM1 7h1v1h-1zM14 7h1v1h-1zM0 8h1v1h-1zM14 8h1v1h-1zM0 9h1v1h-1zM4 9h1v1h-1zM11 9h1v1h-1zM15 9h1v1h-1zM1 10h1v1h-1zM5 10h6v1h-6zM13 10h1v1h-1zM2 11h1v1h-1zM12 11h1v1h-1zM2 12h1v1h-1zM4 12h1v1h-1zM6 12h1v1h-1zM9 12h1v1h-1zM11 12h1v1h-1zM13 12h1v1h-1zM1 13h1v1h-1zM4 13h1v1h-1zM6 13h1v1h-1zM9 13h1v1h-1zM11 13h1v1h-1zM14 13h1v1h-1z", "c": "M1 1h2v1h-2zM13 1h2v1h-2zM2 2h1v1h-1zM13 2h1v1h-1zM1 3h2v1h-2zM13 3h2v1h-2zM2 7h12v1h-12zM1 8h2v1h-2zM4 8h10v1h-10zM1 9h3v1h-3zM5 9h6v1h-6zM12 9h3v1h-3zM2 10h3v1h-3zM11 10h2v1h-2zM3 11h9v1h-9z", "d": "M0 0", "w": "M6 5h1v1h-1zM10 5h1v1h-1zM3 8h1v1h-1z", "a": "M1 2h1v1h-1zM14 2h1v1h-1z"}, {"o": "M0 1h1v1h-1zM6 1h1v1h-1zM9 1h1v1h-1zM15 1h1v1h-1zM0 2h2v1h-2zM6 2h4v1h-4zM14 2h2v1h-2zM0 3h1v1h-1zM2 3h1v1h-1zM5 3h1v1h-1zM10 3h1v1h-1zM13 3h1v1h-1zM15 3h1v1h-1zM0 4h1v1h-1zM3 4h2v1h-2zM11 4h2v1h-2zM15 4h1v1h-1zM0 5h1v1h-1zM4 5h1v1h-1zM6 5h2v1h-2zM9 5h1v1h-1zM11 5h1v1h-1zM15 5h1v1h-1zM0 6h1v1h-1zM15 6h1v1h-1zM0 7h1v1h-1zM15 7h1v1h-1zM1 8h1v1h-1zM3 8h2v1h-2zM11 8h2v1h-2zM14 8h1v1h-1zM1 9h2v1h-2zM5 9h1v1h-1zM10 9h1v1h-1zM13 9h2v1h-2zM6 10h1v1h-1zM9 10h1v1h-1zM7 11h2v1h-2z", "c": "M1 3h1v1h-1zM6 3h4v1h-4zM14 3h1v1h-1zM1 4h2v1h-2zM5 4h1v1h-1zM7 4h2v1h-2zM10 4h1v1h-1zM13 4h2v1h-2zM1 5h3v1h-3zM5 5h1v1h-1zM8 5h1v1h-1zM10 5h1v1h-1zM12 5h3v1h-3zM1 6h14v1h-14zM1 7h5v1h-5zM10 7h5v1h-5zM2 8h1v1h-1zM5 8h2v1h-2zM9 8h2v1h-2zM13 8h1v1h-1zM6 9h4v1h-4zM7 10h2v1h-2z", "d": "M0 0", "w": "M6 4h1v1h-1zM9 4h1v1h-1zM7 8h2v1h-2z", "a": "M6 7h4v1h-4z"}, {"o": "M5 0h6v1h-6zM3 1h2v1h-2zM11 1h2v1h-2zM2 2h1v1h-1zM13 2h1v1h-1zM1 3h1v1h-1zM14 3h1v1h-1zM1 4h1v1h-1zM4 4h1v1h-1zM10 4h1v1h-1zM14 4h1v1h-1zM1 5h1v1h-1zM4 5h2v1h-2zM10 5h2v1h-2zM14 5h1v1h-1zM1 6h1v1h-1zM14 6h1v1h-1zM1 7h1v1h-1zM7 7h2v1h-2zM14 7h1v1h-1zM1 8h1v1h-1zM7 8h2v1h-2zM14 8h1v1h-1zM1 9h1v1h-1zM14 9h1v1h-1zM1 10h1v1h-1zM14 10h1v1h-1zM1 11h1v1h-1zM4 11h1v1h-1zM8 11h1v1h-1zM11 11h1v1h-1zM14 11h1v1h-1zM1 12h1v1h-1zM3 12h1v1h-1zM5 12h3v1h-3zM9 12h2v1h-2zM12 12h1v1h-1zM14 12h1v1h-1zM2 13h1v1h-1zM12 13h1v1h-1z", "c": "M5 1h6v1h-6zM3 2h10v1h-10zM2 3h2v1h-2zM6 3h5v1h-5zM12 3h2v1h-2zM2 4h2v1h-2zM6 4h4v1h-4zM12 4h2v1h-2zM2 5h2v1h-2zM6 5h4v1h-4zM12 5h2v1h-2zM2 6h12v1h-12zM2 7h4v1h-4zM10 7h4v1h-4zM2 8h5v1h-5zM9 8h5v1h-5zM2 9h12v1h-12zM2 10h12v1h-12zM2 11h2v1h-2zM5 11h3v1h-3zM9 11h2v1h-2zM12 11h2v1h-2zM2 12h1v1h-1zM13 12h1v1h-1z", "d": "M0 0", "w": "M4 3h2v1h-2zM11 3h1v1h-1zM5 4h1v1h-1zM11 4h1v1h-1z", "a": "M6 7h1v1h-1zM9 7h1v1h-1z"}, {"o": "M7 0h4v1h-4zM6 1h1v1h-1zM11 1h1v1h-1zM5 2h1v1h-1zM9 2h1v1h-1zM12 2h1v1h-1zM5 3h1v1h-1zM12 3h1v1h-1zM5 4h1v1h-1zM12 4h1v1h-1zM6 5h3v1h-3zM2 6h4v1h-4zM8 6h1v1h-1zM11 6h1v1h-1zM1 7h1v1h-1zM6 7h1v1h-1zM8 7h1v1h-1zM11 7h1v1h-1zM0 8h1v1h-1zM7 8h1v1h-1zM9 8h1v1h-1zM12 8h1v1h-1zM0 9h1v1h-1zM3 9h1v1h-1zM5 9h1v1h-1zM8 9h2v1h-2zM12 9h1v1h-1zM0 10h1v1h-1zM3 10h1v1h-1zM6 10h1v1h-1zM12 10h1v1h-1zM1 11h1v1h-1zM4 11h1v1h-1zM7 11h1v1h-1zM12 11h1v1h-1zM2 12h1v1h-1zM5 12h3v1h-3zM12 12h1v1h-1zM3 13h10v1h-10z", "c": "M7 1h4v1h-4zM6 2h2v1h-2zM10 2h1v1h-1zM6 3h6v1h-6zM6 4h3v1h-3zM9 5h3v1h-3zM9 6h2v1h-2zM2 7h4v1h-4zM9 7h2v1h-2zM1 8h2v1h-2zM5 8h2v1h-2zM10 8h2v1h-2zM1 9h2v1h-2zM6 9h2v1h-2zM10 9h2v1h-2zM1 10h2v1h-2zM7 10h5v1h-5zM2 11h2v1h-2zM8 11h4v1h-4zM3 12h2v1h-2zM8 12h4v1h-4z", "d": "M3 8h2v1h-2z", "w": "M8 2h1v1h-1zM11 2h1v1h-1z", "a": "M9 4h3v1h-3zM13 5h1v1h-1zM13 6h1v1h-1z"}, {"o": "M2 0h3v1h-3zM11 0h3v1h-3zM1 1h1v1h-1zM5 1h1v1h-1zM10 1h1v1h-1zM14 1h1v1h-1zM1 2h1v1h-1zM5 2h6v1h-6zM13 2h1v1h-1zM2 3h1v1h-1zM13 3h1v1h-1zM1 4h1v1h-1zM14 4h1v1h-1zM1 5h1v1h-1zM5 5h1v1h-1zM12 5h1v1h-1zM14 5h1v1h-1zM1 6h1v1h-1zM4 6h2v1h-2zM11 6h2v1h-2zM14 6h1v1h-1zM1 7h1v1h-1zM14 7h1v1h-1zM1 8h1v1h-1zM7 8h2v1h-2zM14 8h1v1h-1zM2 9h1v1h-1zM13 9h1v1h-1zM1 10h1v1h-1zM14 10h1v1h-1zM0 11h1v1h-1zM15 11h1v1h-1zM0 12h1v1h-1zM3 12h1v1h-1zM11 12h1v1h-1zM15 12h1v1h-1zM1 13h2v1h-2zM4 13h2v1h-2zM10 13h2v1h-2zM13 13h2v1h-2z", "c": "M2 1h1v1h-1zM4 1h1v1h-1zM11 1h1v1h-1zM13 1h1v1h-1zM2 2h3v1h-3zM11 2h2v1h-2zM3 3h10v1h-10zM2 4h12v1h-12zM2 5h2v1h-2zM6 5h5v1h-5zM13 5h1v1h-1zM2 6h2v1h-2zM6 6h5v1h-5zM13 6h1v1h-1zM2 7h4v1h-4zM11 7h3v1h-3zM2 8h3v1h-3zM11 8h3v1h-3zM3 9h3v1h-3zM10 9h3v1h-3zM2 10h12v1h-12zM1 11h14v1h-14zM1 12h2v1h-2zM4 12h7v1h-7zM12 12h3v1h-3z", "d": "M0 0", "w": "M4 5h1v1h-1zM11 5h1v1h-1zM6 7h5v1h-5zM5 8h2v1h-2zM9 8h2v1h-2zM6 9h4v1h-4z", "a": "M3 1h1v1h-1zM12 1h1v1h-1z"}, {"o": "M3 0h10v1h-10zM3 1h1v1h-1zM12 1h1v1h-1zM3 2h1v1h-1zM6 2h1v1h-1zM8 2h1v1h-1zM12 2h1v1h-1zM3 3h1v1h-1zM12 3h1v1h-1zM1 4h13v1h-13zM0 5h1v1h-1zM15 5h1v1h-1zM0 6h1v1h-1zM15 6h1v1h-1zM0 7h1v1h-1zM2 7h2v1h-2zM12 7h2v1h-2zM15 7h1v1h-1zM0 8h1v1h-1zM2 8h1v1h-1zM4 8h1v1h-1zM12 8h1v1h-1zM15 8h1v1h-1zM0 9h2v1h-2zM4 9h1v1h-1zM12 9h1v1h-1zM14 9h2v1h-2zM4 10h1v1h-1zM12 10h1v1h-1zM4 11h1v1h-1zM7 11h1v1h-1zM9 11h1v1h-1zM12 11h1v1h-1zM3 12h1v1h-1zM7 12h1v1h-1zM9 12h1v1h-1zM13 12h1v1h-1zM3 13h5v1h-5zM9 13h5v1h-5z", "c": "M4 1h6v1h-6zM11 1h1v1h-1zM4 2h1v1h-1zM7 2h1v1h-1zM10 2h2v1h-2zM4 3h6v1h-6zM11 3h1v1h-1zM1 5h14v1h-14zM1 6h2v1h-2zM4 6h7v1h-7zM12 6h3v1h-3zM1 7h1v1h-1zM4 7h8v1h-8zM14 7h1v1h-1zM1 8h1v1h-1zM5 8h7v1h-7zM14 8h1v1h-1zM5 9h2v1h-2zM8 9h4v1h-4zM5 10h7v1h-7zM5 11h2v1h-2zM10 11h2v1h-2zM4 12h3v1h-3zM10 12h3v1h-3z", "d": "M10 1h1v1h-1zM10 3h1v1h-1zM3 6h1v1h-1zM11 6h1v1h-1zM7 9h1v1h-1z", "w": "M0 0", "a": "M5 2h1v1h-1zM9 2h1v1h-1z"}, {"o": "M2 0h1v1h-1zM10 0h1v1h-1zM2 1h2v1h-2zM9 1h2v1h-2zM3 2h7v1h-7zM2 3h1v1h-1zM10 3h1v1h-1zM13 3h2v1h-2zM1 4h1v1h-1zM5 4h1v1h-1zM11 4h1v1h-1zM13 4h1v1h-1zM15 4h1v1h-1zM1 5h1v1h-1zM4 5h2v1h-2zM11 5h2v1h-2zM15 5h1v1h-1zM1 6h1v1h-1zM14 6h1v1h-1zM2 7h1v1h-1zM13 7h1v1h-1zM3 8h4v1h-4zM14 8h1v1h-1zM0 9h2v1h-2zM5 9h1v1h-1zM15 9h1v1h-1zM0 10h1v1h-1zM3 10h1v1h-1zM5 10h1v1h-1zM14 10h1v1h-1zM1 11h1v1h-1zM4 11h2v1h-2zM13 11h1v1h-1zM2 12h5v1h-5zM9 12h1v1h-1zM11 12h1v1h-1zM14 12h1v1h-1zM7 13h3v1h-3zM12 13h3v1h-3z", "c": "M3 3h7v1h-7zM2 4h2v1h-2zM6 4h5v1h-5zM14 4h1v1h-1zM2 5h2v1h-2zM6 5h5v1h-5zM13 5h2v1h-2zM2 6h12v1h-12zM7 7h6v1h-6zM7 8h7v1h-7zM6 9h2v1h-2zM11 9h4v1h-4zM1 10h2v1h-2zM6 10h2v1h-2zM11 10h3v1h-3zM2 11h2v1h-2zM6 11h7v1h-7zM7 12h2v1h-2zM12 12h2v1h-2z", "d": "M8 9h3v1h-3zM8 10h3v1h-3z", "w": "M4 4h1v1h-1z", "a": "M3 7h4v1h-4z"}, {"o": "M3 1h1v1h-1zM5 1h1v1h-1zM7 1h1v1h-1zM9 1h1v1h-1zM1 3h12v1h-12zM0 4h1v1h-1zM13 4h1v1h-1zM0 5h1v1h-1zM4 5h1v1h-1zM9 5h1v1h-1zM13 5h1v1h-1zM0 6h1v1h-1zM3 6h2v1h-2zM9 6h2v1h-2zM13 6h1v1h-1zM0 7h1v1h-1zM13 7h1v1h-1zM0 8h1v1h-1zM3 8h1v1h-1zM6 8h1v1h-1zM9 8h1v1h-1zM13 8h1v1h-1zM1 9h1v1h-1zM4 9h1v1h-1zM6 9h1v1h-1zM8 9h1v1h-1zM10 9h1v1h-1zM13 9h1v1h-1zM1 10h1v1h-1zM5 10h6v1h-6zM13 10h1v1h-1zM0 11h1v1h-1zM14 11h1v1h-1zM0 12h1v1h-1zM3 12h1v1h-1zM5 12h1v1h-1zM9 12h1v1h-1zM11 12h1v1h-1zM14 12h1v1h-1zM1 13h2v1h-2zM5 13h5v1h-5zM12 13h2v1h-2z", "c": "M1 4h12v1h-12zM1 5h1v1h-1zM5 5h4v1h-4zM12 5h1v1h-1zM1 6h1v1h-1zM5 6h4v1h-4zM12 6h1v1h-1zM1 7h12v1h-12zM1 8h2v1h-2zM11 8h2v1h-2zM2 9h2v1h-2zM11 9h2v1h-2zM2 10h3v1h-3zM11 10h2v1h-2zM1 11h13v1h-13zM1 12h2v1h-2zM6 12h3v1h-3zM12 12h2v1h-2z", "d": "M0 0", "w": "M2 5h2v1h-2zM10 5h2v1h-2zM2 6h1v1h-1zM11 6h1v1h-1zM5 9h1v1h-1zM7 9h1v1h-1zM9 9h1v1h-1z", "a": "M2 0h1v1h-1zM5 0h1v1h-1zM8 0h1v1h-1zM11 0h1v1h-1zM2 1h1v1h-1zM4 1h1v1h-1zM6 1h1v1h-1zM8 1h1v1h-1zM10 1h2v1h-2zM2 2h10v1h-10zM4 8h2v1h-2zM7 8h2v1h-2zM10 8h1v1h-1z"}, {"o": "M5 0h6v1h-6zM3 1h2v1h-2zM11 1h2v1h-2zM2 2h1v1h-1zM13 2h1v1h-1zM2 3h1v1h-1zM13 3h1v1h-1zM2 4h1v1h-1zM5 4h1v1h-1zM9 4h1v1h-1zM11 4h1v1h-1zM14 4h1v1h-1zM2 5h1v1h-1zM4 5h2v1h-2zM10 5h2v1h-2zM13 5h1v1h-1zM2 6h1v1h-1zM13 6h1v1h-1zM2 7h1v1h-1zM13 7h1v1h-1zM3 8h1v1h-1zM13 8h1v1h-1zM2 9h1v1h-1zM4 9h1v1h-1zM6 9h1v1h-1zM8 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM1 10h1v1h-1zM4 10h1v1h-1zM7 10h1v1h-1zM10 10h1v1h-1zM14 10h1v1h-1zM1 11h1v1h-1zM4 11h1v1h-1zM7 11h1v1h-1zM10 11h1v1h-1zM14 11h1v1h-1zM4 12h1v1h-1zM7 12h1v1h-1zM10 12h1v1h-1z", "c": "M5 1h6v1h-6zM3 2h2v1h-2zM6 2h7v1h-7zM3 3h10v1h-10zM3 4h1v1h-1zM6 4h3v1h-3zM12 4h2v1h-2zM3 5h1v1h-1zM6 5h4v1h-4zM12 5h1v1h-1zM3 6h10v1h-10zM3 7h3v1h-3zM10 7h3v1h-3zM4 8h9v1h-9zM3 9h1v1h-1zM5 9h1v1h-1zM7 9h1v1h-1zM9 9h1v1h-1zM11 9h1v1h-1zM13 9h1v1h-1zM2 10h1v1h-1zM5 10h1v1h-1zM8 10h1v1h-1zM11 10h1v1h-1zM13 10h1v1h-1zM5 11h1v1h-1zM8 11h1v1h-1zM11 11h1v1h-1z", "d": "M0 0", "w": "M5 2h1v1h-1zM4 4h1v1h-1zM10 4h1v1h-1z", "a": "M6 7h4v1h-4z"}, {"o": "M4 0h2v1h-2zM8 0h2v1h-2zM11 0h2v1h-2zM3 1h1v1h-1zM6 1h2v1h-2zM10 1h1v1h-1zM13 1h1v1h-1zM2 2h1v1h-1zM14 2h1v1h-1zM1 3h1v1h-1zM15 3h1v1h-1zM1 4h1v1h-1zM14 4h1v1h-1zM2 5h2v1h-2zM12 5h2v1h-2zM4 6h1v1h-1zM7 6h2v1h-2zM11 6h1v1h-1zM4 7h1v1h-1zM6 7h2v1h-2zM9 7h3v1h-3zM4 8h1v1h-1zM7 8h2v1h-2zM11 8h1v1h-1zM4 9h1v1h-1zM11 9h1v1h-1zM2 10h3v1h-3zM11 10h3v1h-3zM1 11h1v1h-1zM3 11h1v1h-1zM5 11h1v1h-1zM11 11h1v1h-1zM13 11h1v1h-1zM15 11h1v1h-1zM1 12h1v1h-1zM5 12h1v1h-1zM8 12h1v1h-1zM11 12h1v1h-1zM15 12h1v1h-1zM4 13h3v1h-3zM9 13h3v1h-3z", "c": "M4 1h2v1h-2zM8 1h2v1h-2zM11 1h2v1h-2zM3 2h11v1h-11zM2 3h3v1h-3zM6 3h4v1h-4zM11 3h4v1h-4zM2 4h12v1h-12z", "d": "M5 3h1v1h-1zM10 3h1v1h-1zM4 5h8v1h-8zM5 6h1v1h-1zM9 6h1v1h-1zM12 6h1v1h-1zM5 7h1v1h-1zM8 7h1v1h-1zM12 7h1v1h-1zM5 8h2v1h-2zM9 8h2v1h-2zM5 9h1v1h-1zM10 9h1v1h-1zM5 10h6v1h-6zM2 11h1v1h-1zM6 11h5v1h-5zM14 11h1v1h-1zM6 12h2v1h-2zM9 12h2v1h-2z", "w": "M6 6h1v1h-1zM10 6h1v1h-1z", "a": "M6 9h4v1h-4z"}, {"o": "M11 0h3v1h-3zM10 1h1v1h-1zM14 1h1v1h-1zM11 2h1v1h-1zM14 2h1v1h-1zM12 3h1v1h-1zM14 3h1v1h-1zM1 4h2v1h-2zM12 4h1v1h-1zM14 4h1v1h-1zM0 5h1v1h-1zM3 5h1v1h-1zM5 5h8v1h-8zM14 5h1v1h-1zM0 6h1v1h-1zM2 6h1v1h-1zM4 6h1v1h-1zM14 6h1v1h-1zM1 7h3v1h-3zM7 7h1v1h-1zM10 7h1v1h-1zM14 7h1v1h-1zM3 8h1v1h-1zM14 8h1v1h-1zM3 9h1v1h-1zM13 9h1v1h-1zM2 10h1v1h-1zM4 10h1v1h-1zM6 10h1v1h-1zM9 10h1v1h-1zM11 10h1v1h-1zM13 10h1v1h-1zM1 11h1v1h-1zM4 11h1v1h-1zM6 11h1v1h-1zM9 11h1v1h-1zM11 11h1v1h-1zM14 11h1v1h-1z", "c": "M11 1h1v1h-1zM13 1h1v1h-1zM12 2h2v1h-2zM13 3h1v1h-1zM13 4h1v1h-1zM1 5h2v1h-2zM13 5h1v1h-1zM1 6h1v1h-1zM5 6h9v1h-9zM4 7h2v1h-2zM8 7h1v1h-1zM11 7h3v1h-3zM4 8h10v1h-10z", "d": "M4 9h9v1h-9z", "w": "M6 7h1v1h-1zM9 7h1v1h-1z", "a": "M12 1h1v1h-1z"}, {"o": "M0 1h1v1h-1zM3 1h1v1h-1zM7 1h2v1h-2zM12 1h1v1h-1zM15 1h1v1h-1zM1 2h1v1h-1zM4 2h1v1h-1zM6 2h1v1h-1zM9 2h1v1h-1zM11 2h1v1h-1zM14 2h1v1h-1zM2 3h2v1h-2zM5 3h1v1h-1zM10 3h1v1h-1zM12 3h2v1h-2zM3 4h2v1h-2zM11 4h2v1h-2zM1 5h2v1h-2zM4 5h1v1h-1zM11 5h1v1h-1zM13 5h2v1h-2zM0 6h1v1h-1zM4 6h1v1h-1zM11 6h1v1h-1zM15 6h1v1h-1zM3 7h2v1h-2zM11 7h2v1h-2zM2 8h1v1h-1zM5 8h1v1h-1zM10 8h1v1h-1zM13 8h1v1h-1zM1 9h1v1h-1zM4 9h1v1h-1zM6 9h1v1h-1zM9 9h1v1h-1zM11 9h1v1h-1zM14 9h1v1h-1zM0 10h1v1h-1zM3 10h1v1h-1zM7 10h2v1h-2zM12 10h1v1h-1zM15 10h1v1h-1z", "c": "M7 2h2v1h-2zM6 3h4v1h-4zM5 4h6v1h-6zM5 5h1v1h-1zM7 5h2v1h-2zM10 5h1v1h-1zM5 6h1v1h-1zM7 6h2v1h-2zM10 6h1v1h-1zM5 7h6v1h-6zM6 8h4v1h-4zM7 9h2v1h-2z", "d": "M0 0", "w": "M6 5h1v1h-1zM9 5h1v1h-1z", "a": "M6 6h1v1h-1zM9 6h1v1h-1z"}, {"o": "M5 0h6v1h-6zM5 1h1v1h-1zM10 1h1v1h-1zM3 2h10v1h-10zM4 3h1v1h-1zM11 3h1v1h-1zM3 4h1v1h-1zM12 4h1v1h-1zM3 5h1v1h-1zM5 5h2v1h-2zM9 5h2v1h-2zM12 5h1v1h-1zM3 6h1v1h-1zM6 6h1v1h-1zM9 6h1v1h-1zM12 6h1v1h-1zM3 7h1v1h-1zM12 7h1v1h-1zM4 8h1v1h-1zM6 8h4v1h-4zM11 8h1v1h-1zM0 9h1v1h-1zM4 9h1v1h-1zM11 9h1v1h-1zM15 9h1v1h-1zM1 10h1v1h-1zM3 10h1v1h-1zM12 10h1v1h-1zM14 10h1v1h-1zM2 11h1v1h-1zM13 11h1v1h-1zM2 12h1v1h-1zM13 12h1v1h-1zM3 13h10v1h-10z", "c": "M5 3h6v1h-6zM4 4h8v1h-8zM4 5h1v1h-1zM7 5h2v1h-2zM11 5h1v1h-1zM4 6h1v1h-1zM7 6h2v1h-2zM11 6h1v1h-1zM4 7h3v1h-3zM10 7h2v1h-2zM5 8h1v1h-1zM10 8h1v1h-1zM5 9h6v1h-6zM4 10h8v1h-8zM3 11h4v1h-4zM8 11h5v1h-5zM3 12h4v1h-4zM8 12h5v1h-5z", "d": "M0 0", "w": "M5 6h1v1h-1zM10 6h1v1h-1zM7 11h1v1h-1zM7 12h1v1h-1z", "a": "M6 1h4v1h-4zM7 7h3v1h-3z"}, {"o": "M7 0h2v1h-2zM6 1h1v1h-1zM9 1h1v1h-1zM5 2h1v1h-1zM9 2h1v1h-1zM2 3h4v1h-4zM10 3h4v1h-4zM1 4h1v1h-1zM14 4h2v1h-2zM0 5h1v1h-1zM4 5h1v1h-1zM15 5h1v1h-1zM0 6h1v1h-1zM3 6h2v1h-2zM15 6h1v1h-1zM0 7h1v1h-1zM14 7h1v1h-1zM0 8h1v1h-1zM13 8h2v1h-2zM1 9h1v1h-1zM14 9h1v1h-1zM2 10h11v1h-11zM14 10h2v1h-2zM11 11h1v1h-1zM14 11h1v1h-1z", "c": "M7 1h2v1h-2zM6 2h3v1h-3zM6 3h4v1h-4zM2 4h12v1h-12zM1 5h2v1h-2zM5 5h10v1h-10zM1 6h2v1h-2zM5 6h10v1h-10zM5 7h9v1h-9zM1 8h1v1h-1zM5 8h8v1h-8zM12 9h2v1h-2z", "d": "M2 9h10v1h-10z", "w": "M3 5h1v1h-1zM2 8h3v1h-3z", "a": "M1 7h4v1h-4z"}, {"o": "M7 0h2v1h-2zM3 2h10v1h-10zM3 3h1v1h-1zM12 3h1v1h-1zM3 4h1v1h-1zM6 4h1v1h-1zM10 4h1v1h-1zM12 4h1v1h-1zM3 5h1v1h-1zM5 5h2v1h-2zM9 5h2v1h-2zM12 5h1v1h-1zM3 6h1v1h-1zM12 6h1v1h-1zM3 7h10v1h-10zM1 8h2v1h-2zM4 8h1v1h-1zM11 8h1v1h-1zM13 8h2v1h-2zM0 9h1v1h-1zM2 9h3v1h-3zM11 9h2v1h-2zM14 9h1v1h-1zM0 10h1v1h-1zM2 10h1v1h-1zM4 10h1v1h-1zM11 10h1v1h-1zM13 10h1v1h-1zM15 10h1v1h-1zM1 11h2v1h-2zM4 11h1v1h-1zM11 11h1v1h-1zM13 11h2v1h-2zM4 12h3v1h-3zM9 12h3v1h-3zM4 13h1v1h-1zM6 13h1v1h-1zM9 13h1v1h-1zM11 13h1v1h-1z", "c": "M4 3h8v1h-8zM4 4h1v1h-1zM7 4h2v1h-2zM11 4h1v1h-1zM4 5h1v1h-1zM7 5h2v1h-2zM11 5h1v1h-1zM4 6h2v1h-2zM10 6h2v1h-2zM5 8h6v1h-6zM1 9h1v1h-1zM5 9h2v1h-2zM9 9h2v1h-2zM13 9h1v1h-1zM1 10h1v1h-1zM5 10h2v1h-2zM9 10h2v1h-2zM14 10h1v1h-1zM5 11h6v1h-6z", "d": "M7 9h2v1h-2zM7 10h2v1h-2zM5 13h1v1h-1zM10 13h1v1h-1z", "w": "M5 4h1v1h-1zM9 4h1v1h-1z", "a": "M7 1h2v1h-2zM6 6h4v1h-4z"}, {"o": "M6 0h2v1h-2zM5 1h1v1h-1zM8 1h1v1h-1zM4 2h1v1h-1zM9 2h1v1h-1zM3 3h8v1h-8zM1 4h2v1h-2zM11 4h2v1h-2zM2 5h1v1h-1zM5 5h1v1h-1zM8 5h1v1h-1zM11 5h1v1h-1zM2 6h1v1h-1zM6 6h3v1h-3zM11 6h1v1h-1zM2 7h1v1h-1zM11 7h1v1h-1zM2 8h1v1h-1zM5 8h1v1h-1zM8 8h1v1h-1zM11 8h1v1h-1zM2 9h1v1h-1zM11 9h1v1h-1zM14 9h1v1h-1zM3 10h1v1h-1zM11 10h1v1h-1zM13 10h1v1h-1zM15 10h1v1h-1zM3 11h1v1h-1zM11 11h1v1h-1zM13 11h2v1h-2zM2 12h1v1h-1zM5 12h1v1h-1zM9 12h1v1h-1zM12 12h1v1h-1zM2 13h3v1h-3zM6 13h3v1h-3zM10 13h3v1h-3z", "c": "M6 1h2v1h-2zM5 2h4v1h-4zM3 5h2v1h-2zM9 5h2v1h-2zM3 6h3v1h-3zM9 6h2v1h-2zM3 7h1v1h-1zM6 7h2v1h-2zM10 7h1v1h-1zM3 8h2v1h-2zM6 8h2v1h-2zM9 8h2v1h-2zM3 9h3v1h-3zM8 9h3v1h-3zM4 10h7v1h-7zM14 10h1v1h-1zM4 11h7v1h-7zM3 12h2v1h-2zM6 12h3v1h-3zM10 12h2v1h-2z", "d": "M0 0", "w": "M4 7h2v1h-2zM8 7h2v1h-2z", "a": "M3 4h8v1h-8zM6 9h2v1h-2z"}, {"o": "M7 0h1v1h-1zM9 0h1v1h-1zM6 1h1v1h-1zM8 1h1v1h-1zM10 1h1v1h-1zM6 2h1v1h-1zM10 2h1v1h-1zM1 3h1v1h-1zM5 3h1v1h-1zM8 3h1v1h-1zM11 3h1v1h-1zM15 3h1v1h-1zM1 4h2v1h-2zM5 4h1v1h-1zM10 4h1v1h-1zM14 4h2v1h-2zM1 5h1v1h-1zM3 5h1v1h-1zM5 5h1v1h-1zM11 5h1v1h-1zM13 5h1v1h-1zM15 5h1v1h-1zM1 6h1v1h-1zM4 6h2v1h-2zM10 6h3v1h-3zM15 6h1v1h-1zM2 7h1v1h-1zM14 7h1v1h-1zM3 8h1v1h-1zM12 8h1v1h-1zM4 9h1v1h-1zM11 9h1v1h-1zM5 10h1v1h-1zM10 10h1v1h-1zM4 11h1v1h-1zM6 11h1v1h-1zM9 11h1v1h-1zM11 11h1v1h-1zM3 12h1v1h-1zM6 12h1v1h-1zM9 12h1v1h-1zM12 12h1v1h-1zM2 13h1v1h-1zM6 13h1v1h-1zM9 13h1v1h-1zM13 13h1v1h-1z", "c": "M7 2h3v1h-3zM6 3h1v1h-1zM9 3h2v1h-2zM6 4h4v1h-4zM2 5h1v1h-1zM6 5h3v1h-3zM14 5h1v1h-1zM2 6h2v1h-2zM6 6h4v1h-4zM13 6h2v1h-2zM3 7h11v1h-11zM4 8h8v1h-8zM5 9h6v1h-6z", "d": "M6 10h4v1h-4z", "w": "M7 3h1v1h-1z", "a": "M7 1h1v1h-1zM9 1h1v1h-1zM9 5h2v1h-2zM5 11h1v1h-1zM7 11h2v1h-2zM10 11h1v1h-1zM4 12h1v1h-1zM7 12h2v1h-2zM11 12h1v1h-1z"}, {"o": "M13 0h2v1h-2zM12 1h1v1h-1zM14 1h1v1h-1zM1 2h5v1h-5zM11 2h1v1h-1zM14 2h1v1h-1zM0 3h1v1h-1zM6 3h1v1h-1zM10 3h1v1h-1zM13 3h1v1h-1zM0 4h1v1h-1zM7 4h1v1h-1zM9 4h1v1h-1zM12 4h1v1h-1zM0 5h1v1h-1zM7 5h2v1h-2zM11 5h2v1h-2zM1 6h1v1h-1zM13 6h1v1h-1zM2 7h1v1h-1zM12 7h1v1h-1zM14 7h1v1h-1zM1 8h2v1h-2zM12 8h1v1h-1zM14 8h2v1h-2zM0 9h1v1h-1zM11 9h1v1h-1zM13 9h1v1h-1zM15 9h1v1h-1zM0 10h1v1h-1zM3 10h1v1h-1zM11 10h1v1h-1zM14 10h1v1h-1zM1 11h2v1h-2zM4 11h1v1h-1zM7 11h1v1h-1zM10 11h1v1h-1zM4 12h1v1h-1zM6 12h3v1h-3zM10 12h1v1h-1z", "c": "M13 1h1v1h-1zM12 2h2v1h-2zM1 3h1v1h-1zM3 3h1v1h-1zM5 3h1v1h-1zM11 3h2v1h-2zM1 4h6v1h-6zM10 4h2v1h-2zM3 5h4v1h-4zM9 5h2v1h-2zM2 6h11v1h-11zM3 7h3v1h-3zM8 7h4v1h-4zM13 7h1v1h-1zM3 8h3v1h-3zM8 8h4v1h-4zM1 9h5v1h-5zM8 9h3v1h-3zM14 9h1v1h-1zM1 10h2v1h-2zM4 10h7v1h-7zM5 11h2v1h-2zM8 11h2v1h-2z", "d": "M6 7h2v1h-2zM6 8h2v1h-2zM6 9h2v1h-2z", "w": "M2 3h1v1h-1zM4 3h1v1h-1z", "a": "M1 0h1v1h-1zM3 0h1v1h-1zM5 0h1v1h-1zM1 1h5v1h-5zM1 5h2v1h-2zM5 12h1v1h-1zM9 12h1v1h-1z"}];
  this.mMonColors = ['#c9b6ff', '#ff9bb8', '#8fd0ff', '#b4a8cc', '#e8deff', '#8fe39a', '#bfe6ff', '#f5c9a0', '#ff7aa2', '#7c6bb8', '#ff9bd2', '#8fbf6f', '#ff8a5c', '#b8f0ff', '#eef6ff', '#7fa8d6', '#b4b8c4', '#9b7bd6', '#ff6b5c', '#ffcf4d'];
  this.mMaxLevel = 20;
  this.mStats = (t) => ({ atk: 3 * Math.pow(2.2, t - 1), hp: 20 * Math.pow(2.2, t - 1) });
  this.mMon = (L) => ({ hp: 40 * Math.pow(1.75, L - 1), atk: 4 * Math.pow(1.6, L - 1) });
  this.mFresh = () => { const board = [0, 0, 0, 0, 1, 0, 0, 0, 0]; return { coins: 30, level: 1, board, sel: -1, msg: '', battle: null, result: null }; };
  // Merge Warriors progress (coins, level, board) is saved, so it belongs to the signed-in account
  this.mLoad = () => {
    const g = this.mFresh();
    try {
      const o = JSON.parse(window.localStorage.getItem('capyDuKy.merge') || 'null');
      if (o && Array.isArray(o.board) && o.board.length === 9) { g.board = o.board.map((v) => Math.max(0, v | 0)); g.coins = Math.max(0, o.coins | 0); g.level = Math.max(1, o.level | 0); }
    } catch (e) {}
    return g;
  };
  this.mGame = this.mLoad();
  this.mSet = (patch) => {
    this.mGame = Object.assign({}, this.mGame, patch);
    if ('board' in patch || 'coins' in patch || 'level' in patch) { try { window.localStorage.setItem('capyDuKy.merge', JSON.stringify({ coins: this.mGame.coins, level: this.mGame.level, board: this.mGame.board })); } catch (e) {} }
    this.setState({ m: this.mGame });
  };
}

export class MergeMethods {
  mTeam(board) {
    let hp = 0, atk = 0, count = 0;
    board.forEach((t) => { if (t) { const st = this.mStats(t); hp += st.hp; atk += st.atk; count += 1; } });
    return { hp, atk, count };
  }

  mTap(i) {
    const g = this.mGame;
    if (g.battle) return;
    const board = g.board.slice(), sel = g.sel, t = board[i];
    if (sel < 0) { if (t) { this.sfx('ui'); this.mSet({ sel: i, msg: '' }); } return; }
    if (sel === i) { this.mSet({ sel: -1 }); return; }
    if (!t) { board[i] = board[sel]; board[sel] = 0; this.sfx('ui'); this.mSet({ board, sel: -1, msg: '' }); return; }
    if (t === board[sel]) {
      if (t >= this.mMaxTier) { this.sfx('bump'); this.mSet({ sel: -1, msg: this.L('Chiến binh Cầu vồng đã mạnh nhất rồi!', 'The Rainbow warrior is already the strongest!') }); return; }
      board[i] = t + 1; board[sel] = 0;
      this.sfx('grow');
      this.mSet({ board, sel: -1, msg: this.L('Ghép thành chiến binh ' + this.nm(this.mTiers[t + 1]) + '!', 'Merged into a ' + this.nm(this.mTiers[t + 1]) + ' warrior!') });
      return;
    }
    this.mSet({ sel: i, msg: '' });
  }

  mSkates() { const w = (this.state.wardrobe || {}).wear || {}; const it = this.wearItems.find((x) => x.id === w.feet); return !!(it && it.fast); }

  mTick() {
    // beat 1: the whole team runs over and hits the monster
    const g = this.mGame, b = g.battle;
    if (!b || b.over) { this.mStopBattle(); return; }
    const team = this.mTeam(g.board);
    const boost = b.armed ? 1.5 : 1;
    const hit = Math.round(team.atk * boost * (0.9 + Math.random() * 0.2));
    const monLeft = Math.max(0, b.mon - hit);
    this.sfx(boost > 1 ? 'clang' : 'stomp');
    this.mSet({ battle: Object.assign({}, b, { armed: false, mon: monLeft, phase: 'team', n: (b.n || 0) + 1, pop: (boost > 1 ? this.L('x1,5 ', 'x1.5 ') : '') + '-' + hit, log: boost > 1 ? this.L('Đòn mạnh x1,5! -', 'Power hit x1.5! -') + hit : this.L('Đội bạn tấn công: -', 'Your team attacks: -') + hit }) });
    if (monLeft <= 0) {
      this.mStopBattle();
      this.mT2 = setTimeout(() => {
        const g2 = this.mGame, reward = Math.round(Math.max(10 + 6 * g2.level, Math.round(12 * Math.pow(1.6, g2.level - 1))) * (this.eventKey() ? 1.5 : 1)), maxed = g2.level >= this.mMaxLevel;
        this.sfx('win');
        const bdayWin = !!this.eventKey();
        this.addCandles(5);
        this.mSet({ coins: g2.coins + reward, level: maxed ? this.mMaxLevel : g2.level + 1,
          battle: Object.assign({}, g2.battle, { over: 'win', log: g2.battle.log }),
          result: { title: maxed ? this.L('Vô địch level 20!', 'Level 20 champion!') : this.L('Thắng rồi!', 'You won!'), text: (maxed ? this.L('Bạn đã hạ cả 20 quái vật. ', 'You beat all 20 monsters. ') : this.L('Mở khoá level ', 'Level ') + (g2.level + 1) + this.L('. ', ' unlocked. ')) + '+' + reward + this.L(' xu', ' coins') + (bdayWin ? ' · +' + 5 * this.candleMul() + ' ' + this.tokName() : '') } });
      }, 700);
      return;
    }
    // beat 2: the monster lunges back
    this.mT2 = setTimeout(() => this.mMonHit(), this.mSkates() ? 300 : 470);
  }

  mMonHit() {
    const g = this.mGame, b = g.battle;
    if (!b || b.over) return;
    const mon = this.mMon(g.level);
    const back = Math.round(mon.atk * (0.9 + Math.random() * 0.2));
    const teamLeft = Math.max(0, b.team - back);
    this.sfx('bump');
    this.mSet({ battle: Object.assign({}, b, { team: teamLeft, phase: 'mon', n: (b.n || 0) + 1, pop: '-' + back, log: this.L('Quái vật đánh trả: -', 'The monster hits back: -') + back }) });
    if (teamLeft <= 0) {
      this.mStopBattle();
      this.mT2 = setTimeout(() => {
        const g2 = this.mGame;
        this.sfx('hurt');
        const bdayLose = !!this.eventKey();
        this.addCandles(2);
        this.mSet({ coins: g2.coins + 3, battle: Object.assign({}, g2.battle, { over: 'lose' }),
          result: { title: this.L('Thua rồi…', 'You lost…'), text: this.L('Ghép thêm để đội mạnh hơn rồi thử lại. +3 xu', 'Merge more to grow stronger, then try again. +3 coins') + (bdayLose ? ' · +' + 2 * this.candleMul() + ' ' + this.tokName() : '') } });
      }, 700);
    }
  }

  mVals() {
    const g = this.mGame, b = g.battle, r = g.result;
    const par = b && (b.n % 2) ? 'a' : 'b';
    const ph = b ? b.phase : '';
    const arenaUnits = g.board.filter((t) => t).map((t) => {
      const T = this.mTiers[t], w = 40 + Math.min(t, 5) * 7;
      const cls = b && b.over === 'lose' ? 'm-dead' : ph === 'team' ? 'm-run-' + par : ph === 'mon' ? 'm-hurt-' + par : 'm-idle';
      return { bcls: T.bcls || '', scls: T.scls || '', color: T.color, dark: T.dark, eye: T.eye, stripes: T.stripes, sc: T.sc, fx: T.fx, aura: T.aura, w: String(w), h: String(Math.round(w * 10 / 12)), cls };
    });
    const team = this.mTeam(g.board), mon = this.mMon(g.level), f = (n) => String(Math.round(n));
    return {
      isMerge: this.state.screen === 'merge',
      isMukbang: this.state.screen === 'mukbang', openMukbang: this.openMukbang, openTycoon: this.openTycoon, openStudio: this.openStudio, closeMukbang: this.closeMukbang,
      mkGameTitle: this.L('2 · Mukbang', '2 · Mukbang'), mkGameDesc: this.L('Đi siêu thị, ăn thật ngon có tiếng, bán thạch và trà sữa kiếm xu', 'Shop, eat with tasty sounds, sell jelly and milk tea to earn coins'),
      ...(() => {
        const mk = this.mk, e = mk.eat, v = mk.view, L = this.L;
        const out = {
          mkTitle: 'Mukbang', mkBackLabel: this.L('← Danh sách', '← Games'), mkMoneyLabel: mk.money + ' xu',
          mkTable: v === 'table', mkMarket: v === 'market', mkSell: v === 'sell', mkJelly: v === 'jelly', mkTea: v === 'tea',
          mkMsg: mk.msg, mkHasMsg: !!mk.msg && !mk.msgOk, mkHasGood: !!mk.msg && mk.msgOk, mkFloat: mk.float, mkHasFloat: !!mk.float,
          mkToTable: this.mkToTable, mkToMarket: this.mkToMarket, mkToSell: this.mkToSell,
          mkMarketBtn: L('Siêu thị', 'Market'), mkMarketSub: L('Mua đồ ăn', 'Buy food'), mkSellBtn: L('Bán hàng', 'Sell'), mkSellSub: L('Kiếm xu', 'Earn coins'),
          mkHomeLabel: L('← Về bàn ăn', '← Back to the table')
        };
        // table
        const eaterIdx = e.who || 0;
        const face = { heart: 'heart', star: 'star', happy: 'happy', rainbow: 'rainbow', fire1: 'fire', fire2: 'fire', cold: 'cold' }[mk.emote] || ''; out.mkP0 = this.mkPersonUrl(eaterIdx, false, face); out.mkP1 = this.mkPersonUrl(eaterIdx, true, face); out.mkChewCls = (mk.sipping != null ? 'mk-person sip' : mk.chew ? 'mk-person chew' : 'mk-person') + (mk.emote === 'fire2' ? ' shake' : '') + (mk.emote === 'cold' ? ' shiver' : ''); out.mkHasEmote = !!mk.emote; out.mkEmoteCls = 'mk-emote k-' + (mk.emote || '');
        out.mkSipping = mk.sipping != null && !!e.plates[mk.sipping]; out.mkSipIcon = out.mkSipping ? e.plates[mk.sipping].icon : '';
        out.mkIsMe = e.who === 0 && !e.live; out.mkIsCust = e.who !== 0;
        out.mkAcc = e.who === 0 ? this.mkAccUrl(mk.style.acc) : ''; out.mkHasAcc = !!out.mkAcc;
        out.mkDress = v === 'dress'; out.mkToDress = this.mkToDress; out.mkDressBtn = L('Trang phục', 'Outfits');
        out.mkDressTitle = L('Trang phục', 'Outfits'); out.mkHairTitle = L('Màu tóc · miễn phí', 'Hair colour · free'); out.mkShirtTitle = L('Màu áo · miễn phí', 'Shirt colour · free'); out.mkAccTitle = L('Phụ kiện · mua bằng xu, mua 1 lần là của bạn', 'Accessories · buy once with coins, yours forever');
        out.mkMe0 = this.mkPersonUrl(0, false); out.mkMeAcc = this.mkAccUrl(mk.style.acc); out.mkMeHasAcc = !!out.mkMeAcc;
        out.mkStyleTitle = this.L('Kiểu tóc · 2 kiểu miễn phí, kiểu khác mua bằng xu', 'Hairstyles · 2 free, others cost coins');
        { const H = this.mkStyle().H;
          out.mkStyles = this.MKH.map((S) => { const owned = !S[3] || mk.owned.indexOf('hair:' + S[0]) >= 0, wearing = (mk.style.hs || 'classic') === S[0];
            return { icon: this.pxUrl('hairi-' + S[0] + H + (mk.style.es || ''), this.mkPersonRows(false, S[0], mk.style.es).slice(0, 18).map((r) => r.replace(/[TL]/g, '.')), this.mkHairPal(H)), name: this.L(S[1], S[2]), pick: this.mkHairFnsS[S[0]],
              tag: wearing ? this.L('✓ Đang để', '✓ Wearing') : owned ? (S[3] ? this.L('Để kiểu này', 'Use') : this.L('Miễn phí', 'Free')) : this.L('Mua · ', 'Buy · ') + S[3] + ' xu', cls: 'capy-btn mk-acc' + (wearing ? ' on' : owned ? '' : ' shop') }; }); }
        out.mkEyeTitle = this.L('Kiểu mắt · 2 kiểu miễn phí, kiểu khác mua bằng xu', 'Eyes · 2 free, others cost coins');
        { const H = this.mkStyle().H, hs = mk.style.hs || 'classic';
          out.mkEyes = this.MKE.map((E) => { const owned = !E[3] || mk.owned.indexOf('eye:' + E[0]) >= 0, wearing = (mk.style.es || 'normal') === E[0];
            return { icon: this.pxUrl('eyei-' + E[0] + H + hs, this.mkPersonRows(false, hs, E[0]).slice(3, 10).map((r) => r.slice(6, 22)), this.mkHairPal(H)), name: this.L(E[1], E[2]), pick: this.mkEyeFns[E[0]],
              tag: wearing ? this.L('✓ Đang dùng', '✓ Using') : owned ? (E[3] ? this.L('Dùng', 'Use') : this.L('Miễn phí', 'Free')) : this.L('Mua · ', 'Buy · ') + E[3] + ' xu', cls: 'capy-btn mk-acc' + (wearing ? ' on' : owned ? '' : ' shop') }; }); }
        out.mkHairs = this.MKD.hairs.map((x, i) => ({ cls: 'mk-sw mk-h' + i + ((mk.style.h | 0) === i ? ' on' : ''), pick: this.mkHairFns[i], aria: L('Tóc ', 'Hair ') + L(x[1], x[2]), pressed: (mk.style.h | 0) === i ? 'true' : 'false' }));
        { const F = e.who === 0 ? this.mkFancy() : null; out.mkFx = this.mkShirtFxUrl(F); out.mkHasFx = !!out.mkFx; out.mkFxCls = 'shirtfx ' + (F ? F[5] : ''); }
        { const F = this.mkFancy(); out.mkMeFx = this.mkShirtFxUrl(F); out.mkMeHasFx = !!out.mkMeFx; out.mkMeFxCls = F ? F[5] : ''; }
        out.mkFancyTitle = L('Áo đặc biệt · mua bằng xu (áo chuyển màu có hiệu ứng)', 'Special shirts · bought with coins (shifting ones animate)');
        out.mkFancyList = this.MKF.filter((F) => !F[7]).map((F) => { const owned = mk.owned.indexOf('shirt:' + F[0]) >= 0, wearing = mk.style.f === F[0];
          return { icon: this.mkFancyIcon(F), icls: F[5], name: L(F[1], F[2]), pick: this.mkFancyFns[F[0]], tag: wearing ? L('✓ Đang mặc', '✓ Wearing') : owned ? L('Mặc', 'Wear') : L('Mua · ', 'Buy · ') + F[3] + ' xu', cls: 'capy-btn mk-acc' + (wearing ? ' on' : owned ? '' : ' shop') }; });
        out.mkShirts = this.MKD.shirts.map((x, i) => ({ cls: 'mk-sw mk-t' + i + ((mk.style.t | 0) === i && !mk.style.f ? ' on' : ''), pick: this.mkShirtFns[i], aria: L('Áo ', 'Shirt ') + L(x[2], x[3]), pressed: (mk.style.t | 0) === i && !mk.style.f ? 'true' : 'false' }));
        out.mkAccs = this.MKD.accs.filter((A) => !A[5]).map((A) => { const owned = !A[3] || mk.owned.indexOf(A[0]) >= 0, wearing = mk.style.acc === A[0];
          return { icon: A[4].length ? this.pxUrl('acci-' + A[0], A[4].filter((r) => r.replace(/\./g, '').length)) : '', hasIcon: A[4].length > 0, name: L(A[1], A[2]), pick: this.mkAccFns[A[0]],
            tag: wearing ? L('✓ Đang đội', '✓ Wearing') : owned ? L('Đội', 'Wear') : L('Mua · ', 'Buy · ') + A[3] + ' xu', cls: 'capy-btn mk-acc' + (wearing ? ' on' : owned ? '' : ' shop') }; });
        out.mkWho = e.who === 0 ? L('Bạn', 'You') : L('Khách', 'Customer');
        out.mkPlates = e.plates.map((pl, i) => ({ icon: pl.icon, cls: 'mk-food ' + (pl.drink ? (mk.sipping === i ? 'away' : '') : (pl.wrapped ? 'wrapped' : pl.opening ? 'opening' : pl.pile || pl.noodle ? '' : 'bt-' + Math.min(4, Math.round(pl.done * 4 / pl.bites)))), bite: this.mkBiteFns[i], drag: this.mkDragFns[i], aria: (pl.drink ? L('Uống một ngụm', 'Take a sip') : L('Cắn một miếng', 'Take a bite')) + (pl.name ? ': ' + pl.name : ''), left: pl.wrapped ? (pl.drink ? L('Chạm để cắm ống hút', 'Tap for a straw') : L('Chạm để mở', 'Tap to open')) : pl.done >= pl.bites ? L('Hết rồi!', 'All gone!') : pl.drink ? L('Còn ' + (pl.bites - pl.done) + ' ngụm', (pl.bites - pl.done) + ' sips left') : L('Còn ' + (pl.bites - pl.done) + ' miếng', (pl.bites - pl.done) + ' bites left') }));
        out.mkHasPlates = e.plates.length > 0; out.mkNoPlates = !e.plates.length;
        out.mkEmptyHint = mk.pantry.length ? L('Chạm vào một món trong tủ đồ ăn để dọn ra bàn.', 'Tap a dish in your pantry to put it on the table.') : L('Chưa có đồ ăn. Vào Siêu thị để mua nhé!', 'No food yet. Visit the Market!');
        out.mkPantry = mk.pantry.map((id, i) => { if (!this.mkServeFns[i]) this.mkServeFns[i] = () => this.mkServe(i); const f = this.mkFood(id); return { icon: this.mkFoodUrl(id), name: L(f[1], f[2]), serve: this.mkServeFns[i], pay: f[6] === 'drink' ? L('Uống hết: +' + Math.round(f[3] * 0.9) + ' xu', 'Drink it: +' + Math.round(f[3] * 0.9)) : L('Ăn hết: +' + Math.round(f[3] * 0.9) + ' xu', 'Eat it: +' + Math.round(f[3] * 0.9)) }; });
        out.mkHasPantry = mk.pantry.length > 0; out.mkPantryTitle = L('Tủ đồ ăn', 'Pantry');
        out.mkBiteHint = e.who === 0 ? (e.plates[0] && e.plates[0].drink ? L('Kéo ly lên miệng rồi thả ra để uống!', 'Drag the drink to the mouth and let go to sip!') : L('Kéo món ăn lên miệng rồi thả ra để ăn một miếng!', 'Drag the food to the mouth and let go to take a bite!')) : L('Kéo lên miệng khách rồi thả ra!', 'Drag it to the customer\'s mouth and let go!');
        // market
        const total = this.mkCartTotal(mk.cart, mk.cartTag);
        const mkItem = (f) => ({ icon: this.mkFoodUrl(f[0]), name: L(f[1], f[2]), price: f[3] + ' xu', add: this.mkAddFns[f[0]], aria: L('Thêm ', 'Add ') + L(f[1], f[2]) + ' · ' + f[3] + ' xu' });
        out.mkDrinks = this.MK.foods.filter((f) => f[6] === 'drink').map(mkItem); out.mkFoodHead = L('Đồ ăn', 'Food'); out.mkDrinkHead = L('Nước uống', 'Drinks');
        out.mkFoods = this.MK.foods.filter((f) => f[6] !== 'drink').map((f) => ({ icon: this.mkFoodUrl(f[0]), name: L(f[1], f[2]), price: f[3] + ' xu', add: this.mkAddFns[f[0]], aria: L('Thêm ', 'Add ') + L(f[1], f[2]) + ' · ' + f[3] + ' xu' }));
        out.mkCart = mk.cart.map((id, i) => { const C = this.mkComboOf((mk.cartTag || [])[i]); return { icon: this.mkFoodUrl(id), del: this.mkCartDel[i], cls: 'capy-btn' + (C ? ' cb' : ''), aria: C ? L('Bỏ ' + C[1], 'Remove ' + C[2]) : L('Bỏ ', 'Remove ') + L(this.mkFood(id)[1], this.mkFood(id)[2]) }; });
        out.mkCartSlots = [0, 1, 2, 3, 4].slice(mk.cart.length).map(() => ({}));
        out.mkCartLabel = L('Giỏ hàng ' + mk.cart.length + '/5 · tổng ' + total + ' xu', 'Basket ' + mk.cart.length + '/5 · total ' + total + ' coins');
        out.mkCartNote = L('Chọn 3 đến 5 món. Chạm món trong giỏ để bỏ ra.', 'Pick 3 to 5 items. Tap an item in the basket to remove it.');
        out.mkCheckout = this.mkCheckout; out.mkCheckoutLabel = L('Tính tiền', 'Check out'); out.mkCanPay = mk.cart.length >= 3;
        out.mkAfterLabel = L('Sau khi trả: ' + mk.money + ' − ' + total + ' = ' + (mk.money - total) + ' xu', 'After paying: ' + mk.money + ' − ' + total + ' = ' + (mk.money - total));
        { const k = this.mkEvKey(), T = k ? this.TOK[k] : null, have = k ? ((mk.ev || {})[k] || 0) : 0;
          out.mkEvOn = !!k; out.mkRootCls = 'mk-root' + (k ? ' mkev-' + k : '');
          out.mkDeco = k && this.MKDECO.ev[k] ? this.MKDECO.ev[k].map((d) => ({ src: this.pxUrl('deco-' + d[0], this.MKDECO.spr[d[0]]), cls: d[1] + (d[2] ? ' da-' + d[2] : '') })) : []; out.mkHasDeco = out.mkDeco.length > 0;
          out.mkEvBar = k ? L('Sự kiện ' + this.mkEvName(k) + ' · bạn có ' + have + ' ' + T[0] + ' · live siêu thị +3, làm thạch +2, bán trà sữa +1 → đổi trang phục sự kiện trong Trang phục', this.mkEvName(k) + ' event · you have ' + have + ' ' + T[1] + ' · market live +3, jelly +2, milk tea +1 → redeem event outfits in Outfits') : '';
          out.mkEvBarCls = 'mk-evbar' + (k ? ' mkevb-' + k : '');
          out.mkEvTokIcon = k ? ((this.state.spr || {})[T[2]] || '') : ''; out.mkEvHasIcon = !!out.mkEvTokIcon;
          out.mkFloat2 = mk.float2 || ''; out.mkHasFloat2 = !!mk.float2;
          out.mkEvDressTitle = k ? L('Trang phục sự kiện · đổi bằng ' + T[0] + ' (bạn có ' + have + ')', 'Event outfits · redeem with ' + T[1] + ' (you have ' + have + ')') : L('Trang phục sự kiện · chỉ đổi được khi có sự kiện, mua rồi thì mặc lúc nào cũng được', 'Event outfits · redeem during events, wear any time once owned');
          out.mkEvItems = this.MKEV.accs.concat(this.MKEV.shirts).map((X) => {
            const isShirt = X.length > 6, ev = isShirt ? X[7] : X[5], key = isShirt ? 'shirt:' + X[0] : X[0], owned = mk.owned.indexOf(key) >= 0, wearing = isShirt ? mk.style.f === X[0] : mk.style.acc === X[0], now = ev === k, TT = this.TOK[ev];
            return { name: L(X[1], X[2]), pick: this.mkEvBuyFns[X[0]], icon: isShirt ? this.mkFancyIcon(X) : this.pxUrl('acci-' + X[0], X[4].filter((r) => r.replace(/\./g, '').length)), icls: isShirt ? X[5] : '',
              tag: wearing ? L('✓ Đang dùng', '✓ Wearing') : owned ? L('Dùng', 'Wear') : now ? L('Đổi · ', 'Redeem · ') + X[3] + ' ' + L(TT[0], TT[1]) : L('Sự kiện ' + this.mkEvName(ev), this.mkEvName(ev) + ' event'),
              cls: 'capy-btn mk-acc' + (wearing ? ' on' : owned ? '' : now ? ' shop evnow' : ' evlock') };
          });
        }
        // side jobs: rolled ice cream and ramen
        out.mkWork = v === 'work';
        out.mkRollBtn = L('Kem cuộn', 'Rolled ice cream'); out.mkRollSub = L('Làm kem cuộn cho bạn capybara · tới 50 xu · Cấp ' + (((mk.wlv || {}).roll || 1) >= this.MKW.max ? 'MAX' : ((mk.wlv || {}).roll || 1)), 'Rolled ice cream for a capybara · up to 50 coins · Level ' + (((mk.wlv || {}).roll || 1) >= this.MKW.max ? 'MAX' : ((mk.wlv || {}).roll || 1)));
        out.mkRamenBtn = L('Quán ramen', 'Ramen bar'); out.mkRamenSub = L('Nấu ramen cho khách · tới 50 xu · Cấp ' + (((mk.wlv || {}).ramen || 1) >= this.MKW.max ? 'MAX' : ((mk.wlv || {}).ramen || 1)), 'Cook ramen for customers · up to 50 coins · Level ' + (((mk.wlv || {}).ramen || 1) >= this.MKW.max ? 'MAX' : ((mk.wlv || {}).ramen || 1)));
        out.mkRollIcon = this.mkR2CupUrl({ b: 'vietquat', finalTops: ['keo', 'socola', 'banhque'] }); out.mkRamenIcon = this.mkRamenUrl({ a: 'miso', finalTops: ['trung', 'naruto', 'hanh'] }, true);
        out.mkStartRoll = this.mkStartRoll; out.mkStartRamen = this.mkStartRamen;
        { const w = mk.work;
          if (w) {
            const kind = w.kind, LK = kind === 'roll2' ? 'roll' : kind, st = w.step, D = kind === 'roll2' ? this.MKW.roll2 : this.MKW[kind], steps = kind === 'roll2' ? this.MKW.roll2Steps : kind === 'roll' ? this.MKW.rollSteps : this.MKW.ramenSteps, idx = steps.indexOf(st), o = w.order, wl = (mk.wlv || {})[LK] || 1;
            out.mkWCooking = st !== 'rate'; out.mkWRate = st === 'rate';
            out.mkWDots = steps.map((x, i) => ({ cls: 'mk-dot2' + (st === 'rate' || i < idx ? ' done' : i === idx ? ' now' : '') }));
            out.mkWKitCls = 'mk-kitchen ' + (kind !== 'ramen' ? 'mk-rollbar' : 'mk-teabar');
            if (kind === 'roll2') {
              const F = this.mkWFind('roll2', 'b', o.b), T1 = this.mkWFind('roll2', 't', o.t[0]), T2 = this.mkWFind('roll2', 't', o.t[1]);
              out.mkWCust = this.mkPersonUrl(99, false); out.mkWOrderTitle = L('Bạn capybara gọi:', 'The capybara orders:');
              out.mkWOrder = L('Kem cuộn ' + F[1].toLowerCase() + ' · ' + T1[1] + ' · ' + T2[1], F[2] + ' rolled ice cream · ' + T1[2] + ' · ' + T2[2]);
              out.mkWOrderImg = this.mkR2CupUrl({ b: o.b, finalTops: o.t });
              out.mkWImg = st === 'rate' ? this.mkR2CupUrl(w) : this.mkR2Url(st === 'fruit' && w.bSel && !w.b ? Object.assign({}, w, { b: w.bSel }) : w);
              out.mkWPrompt = { scoop: L('Bước 1: Múc một viên kem đặt lên chảo lạnh', 'Step 1: Scoop the ice cream onto the cold plate'), fruit: w.bSel ? L('Đúng trái cây rồi thì bấm ✓ xanh, chọn lại cũng được', 'Right fruit? Tap the green ✓, or pick again') : L('Bước 2: Chọn trái cây cho vào kem', 'Step 2: Pick the fruit'),
                chop: L('Bước 3: Bấm 🔪 liên tục để băm trộn (' + w.chop + '/6)', 'Step 3: Chop and mix (' + w.chop + '/6)'), milk: L('Bước 4: Rót sữa vào', 'Step 4: Pour in the milk'), spread: w.frozen ? L('Kem đang đông lại…', 'Freezing…') : L('Bước 5: Dàn mỏng ra khắp chảo (' + w.spread + '/3)', 'Step 5: Spread it over the plate (' + w.spread + '/3)'),
                roll: L('Bước 6: Cuộn từng dải kem bỏ vào cốc (' + w.rolls + '/5)', 'Step 6: Roll each strip into the cup (' + w.rolls + '/5)'), top: L('Bước 7: Chọn topping (tối đa 3) rồi bấm ✓', 'Step 7: Pick toppings (up to 3), then tap ✓') }[st] || '';
              const D2 = this.MKW.roll2, listFor = st === 'fruit' ? 'b' : st === 'top' ? 't' : '';
              out.mkWChoices = listFor ? D2[listFor].map((X) => { const ok = X[4] <= wl, on = listFor === 'b' ? w.bSel === X[0] : w.tops.indexOf(X[0]) >= 0; return { icon: listFor === 'b' ? this.mkWIcon('roll', 'b', X) : this.pxUrl('r2t-' + X[0], X[3]), name: L(X[1], X[2]), pick: this.mkW2PickFns[listFor + X[0]], cls: 'capy-btn mk-btl' + (on ? ' on' : '') + (ok ? '' : ' lock'), tag: ok ? '' : L('🔒 Cấp ' + X[4], '🔒 Lv ' + X[4]) }; }) : [];
              out.mkWCanOk = !w.busy && ((st === 'fruit' && !!w.bSel) || (st === 'top' && w.tops.length > 0));
              out.mkWHasAct = !w.busy && ((st === 'scoop' && !w.scooped) || st === 'chop' || (st === 'milk' && !w.poured) || (st === 'spread' && !w.frozen) || st === 'roll');
              out.mkWActLabel = { scoop: L('🍨 Múc kem', '🍨 Scoop'), chop: L('🔪 Băm trộn', '🔪 Chop & mix'), milk: L('🥛 Rót sữa', '🥛 Pour milk'), spread: L('Dàn mỏng', 'Spread'), roll: L('🌀 Cuộn kem', '🌀 Roll') }[st] || '';
              out.mkWAct = this.mkW2Act; out.mkWHasBar = false;
              out.mkWServeLabel = L('Mang cho bạn capybara', 'Serve the capybara');
              out.mkWRateText = L('Đúng ' + (w.score || 0) + '/3 (trái cây, topping) · bạn capybara trả ' + (w.reward || 0) + ' xu khi ăn xong', (w.score || 0) + '/3 right (fruit, toppings) · ' + (w.reward || 0) + ' coins once it is eaten');
            } else if (kind === 'roll') {
              const A = this.mkWFind('roll', 'a', o.a), B = this.mkWFind('roll', 'b', o.b), C = this.mkWFind('roll', 'c', o.c);
              out.mkWCust = this.mkPersonUrl(0, false); out.mkWOrderTitle = L('Yêu cầu từ người xem · ' + w.name, 'Viewer request · ' + w.name);
              out.mkWOrder = L('Kem cuộn vị ' + A[1].toLowerCase() + ', trộn ' + B[1].toLowerCase() + ', rưới ' + C[1].toLowerCase(), A[2] + ' rolled ice cream with ' + B[2].toLowerCase() + ' and ' + C[2].toLowerCase());
              out.mkWOrderImg = this.mkRollUrl({ a: o.a, b: o.b, c: o.c, step: 'rate' }, true);
              out.mkWImg = this.mkRollUrl(w, st === 'rate');
              const n = { milk: w.busy ? L('Đang đổ sữa lên chảo lạnh…', 'Pouring onto the cold plate…') : w.aSel ? L('Đúng vị rồi thì bấm ✓ xanh để đổ, chọn lại cũng được', 'Right flavour? Tap the green ✓ to pour, or pick again') : L('Bước 1: Chọn vị kem', 'Step 1: Pick the ice cream flavour'),
                mix: !w.b ? (w.bSel ? L('Đúng món rồi thì bấm ✓ xanh, chọn lại cũng được', 'Right one? Tap the green ✓, or pick again') : L('Bước 2: Chọn món trộn vào kem', 'Step 2: Pick something to mix in')) : L('Bấm 🔪 liên tục để băm trộn (' + w.mix + '/6)', 'Tap 🔪 again and again to chop and mix (' + w.mix + '/6)'),
                spread: w.frozen ? L('Kem đang đông lại…', 'The ice cream is freezing…') : L('Bước 3: Dàn mỏng kem ra chảo (' + w.spread + '/4)', 'Step 3: Spread it thin (' + w.spread + '/4)'), roll: L('Bước 4: Cuộn kem thành từng cuộn (' + w.rolls + '/4)', 'Step 4: Roll it up (' + w.rolls + '/4)'),
                top: w.cSel ? L('Đúng sốt rồi thì bấm ✓ xanh, chọn lại cũng được', 'Right sauce? Tap the green ✓, or pick again') : L('Bước 5: Chọn sốt rưới lên kem', 'Step 5: Pick a sauce') };
              out.mkWPrompt = n[st] || '';
              const listFor = st === 'milk' ? 'a' : st === 'mix' && !w.b ? 'b' : st === 'top' ? 'c' : '', sel = { a: w.a || w.aSel, b: w.b || w.bSel, c: w.c || w.cSel };
              out.mkWChoices = listFor ? D[listFor].map((X) => { const ok = X[4] <= wl; return { icon: this.mkWIcon('roll', listFor, X), name: L(X[1], X[2]), pick: this.mkWPickFns['roll' + listFor + X[0]], cls: 'capy-btn mk-btl' + (sel[listFor] === X[0] ? ' on' : '') + (ok ? '' : ' lock'), tag: ok ? '' : L('🔒 Cấp ' + X[4], '🔒 Lv ' + X[4]) }; }) : [];
              out.mkWCanOk = !w.busy && ((st === 'milk' && !!w.aSel) || (st === 'mix' && !w.b && !!w.bSel) || (st === 'top' && !!w.cSel));
              out.mkWHasAct = !w.busy && ((st === 'mix' && !!w.b) || st === 'spread' || st === 'roll');
              out.mkWActLabel = st === 'mix' ? L('🔪 Băm trộn', '🔪 Chop & mix') : st === 'spread' ? L('🧊 Dàn mỏng', '🧊 Spread') : L('🌀 Cuộn kem', '🌀 Roll');
              out.mkWAct = st === 'mix' ? this.mkRMix : st === 'spread' ? this.mkRSpread : this.mkRRoll;
              out.mkWHasBar = false;
              out.mkWServeLabel = L('Lên sóng ăn thử!', 'Eat it live!');
              out.mkWRateText = L('Đúng ' + (w.score || 0) + '/3 (vị, món trộn, sốt) · thưởng ' + (w.reward || 0) + ' xu khi ăn hết trên live', (w.score || 0) + '/3 right (flavour, mix-in, sauce) · ' + (w.reward || 0) + ' coins once you eat it live');
            } else {
              const A = this.mkWFind('ramen', 'a', o.a), T1 = this.mkWFind('ramen', 't', o.t[0]), T2 = this.mkWFind('ramen', 't', o.t[1]);
              out.mkWCust = this.mkPersonUrl(w.cust, false); out.mkWOrderTitle = L('Khách gọi:', 'Order:');
              out.mkWOrder = L('Ramen ' + A[1].toLowerCase() + ' · ' + T1[1] + ' · ' + T2[1], A[2] + ' ramen · ' + T1[2] + ' · ' + T2[2]);
              out.mkWOrderImg = this.mkRamenUrl({ a: o.a, finalTops: o.t }, true);
              out.mkWImg = this.mkRamenUrl(w, false);
              const res = { song: L('Mì còn sống!', 'Noodles undercooked!'), vua: L('Mì chín tới, tuyệt vời! +10 xu', 'Perfect noodles! +10 coins'), nat: L('Mì bị nát rồi…', 'Overcooked noodles…') }[w.done] || '';
              const n = { broth: w.aSel ? L('Đúng nước dùng rồi thì bấm ✓ xanh, chọn lại cũng được', 'Right broth? Tap the green ✓, or pick again') : L('Bước 1: Chọn nước dùng', 'Step 1: Pick the broth'),
                boil: w.done ? res : w.boiling ? L('Vớt mì khi thanh chạy vào vùng xanh!', 'Lift the noodles when the bar is in the green!') : L('Bước 2: Thả mì vào nồi, vớt ra đúng lúc', 'Step 2: Drop the noodles in, lift them out at the right moment'),
                pour: (res ? res + ' · ' : '') + L('Bước 3: Chan nước dùng vào tô', 'Step 3: Pour the broth'), top: L('Bước 4: Chọn topping (tối đa 3) rồi bấm ✓', 'Step 4: Pick toppings (up to 3), then tap ✓') };
              out.mkWPrompt = n[st] || '';
              const listFor = st === 'broth' ? 'a' : st === 'top' ? 't' : '';
              out.mkWChoices = listFor ? D[listFor].map((X) => { const ok = X[4] <= wl, on = listFor === 'a' ? (w.a || w.aSel) === X[0] : w.tops.indexOf(X[0]) >= 0; return { icon: this.mkWIcon('ramen', listFor, X), name: L(X[1], X[2]), pick: this.mkWPickFns['ramen' + listFor + X[0]], cls: 'capy-btn mk-btl' + (on ? ' on' : '') + (ok ? '' : ' lock'), tag: ok ? '' : L('🔒 Cấp ' + X[4], '🔒 Lv ' + X[4]) }; }) : [];
              out.mkWCanOk = !w.busy && ((st === 'broth' && !!w.aSel) || (st === 'top' && w.tops.length > 0));
              out.mkWHasAct = !w.busy && ((st === 'boil' && !w.done) || (st === 'pour' && !w.poured));
              out.mkWActLabel = st === 'boil' ? (w.boiling ? L('🥢 Vớt mì!', '🥢 Lift!') : L('🍜 Thả mì vào nồi', '🍜 Drop the noodles')) : L('🥣 Chan nước dùng', '🥣 Pour the broth');
              out.mkWAct = st === 'boil' ? this.mkNBoil : this.mkNPour;
              out.mkWHasBar = st === 'boil'; out.mkWBarCls = 'fill p' + Math.round((w.boil || 0) / 5) * 5;
              out.mkWServeLabel = L('Mang ra cho khách', 'Serve it');
              out.mkWRateText = L('Đúng ' + (w.score || 0) + '/3 (nước dùng, topping) · mì ' + ({ song: 'còn sống', vua: 'chín tới', nat: 'bị nát' }[w.done] || '') + ' · khách trả ' + (w.reward || 0) + ' xu khi ăn xong', (w.score || 0) + '/3 right · noodles ' + ({ song: 'undercooked', vua: 'perfect', nat: 'overcooked' }[w.done] || '') + ' · ' + (w.reward || 0) + ' coins once they finish');
              if (st === 'rate') out.mkWImg = this.mkRamenUrl(w, true);
            }
            out.mkWHasChoices = out.mkWChoices.length > 0;
            { const nm = kind === 'roll2' && st === 'fruit' && w.bSel ? this.mkWFind('roll2', 'b', w.bSel) : null; out.mkWOkLabel = nm ? L('✓ Cho ' + nm[1].toLowerCase() + ' vào', '✓ Add the ' + nm[2].toLowerCase()) : L('✓ Xác nhận', '✓ Confirm'); }
            out.mkWImgCls = 'mk-bigcup' + (w.busy ? ' bump' : '') + ((kind === 'roll' || kind === 'roll2') && st !== 'top' && st !== 'rate' ? ' wide' : '');
            out.mkWOk = this.mkWOk; out.mkWQuit = this.mkWQuit; out.mkWQuitLabel = L('← Thôi, không làm', '← Not now'); out.mkWServe = this.mkWServe;
            out.mkWRateTitle = [L('Cố lên lần sau!', 'Better luck next time!'), L('Tạm được!', 'Not bad!'), L('Tốt lắm!', 'Great!'), L('Hoàn hảo!', 'Perfect!')][w.score || 0]; out.mkWRateCls = 'mk-rate s' + (w.score || 0);
            out.mkWHasXp = !!w.xpGain; out.mkWXp = L('+' + (w.xpGain || 0) + ' điểm kinh nghiệm', '+' + (w.xpGain || 0) + ' XP');
            const max = wl >= this.MKW.max, need = this.mkLvNeed(wl), xp = (mk.wxp || {})[LK] || 0, nm = kind !== 'ramen' ? L('Kem cuộn', 'Rolled ice cream') : L('Ramen', 'Ramen');
            out.mkWLvTitle = nm + ' · ' + (max ? L('Cấp MAX', 'Level MAX') : L('Cấp ', 'Level ') + wl);
            out.mkWLvBar = 'mk-bar-in w' + (max ? 100 : Math.min(100, Math.round(xp * 10 / need) * 10));
            const nextOf = (lv) => Object.keys(D).map((l) => D[l].find((x) => x[4] === lv)).filter(Boolean).map((x) => L(x[1], x[2])).join(', ');
            out.mkWLvText = max ? L('Đã mở khóa tất cả!', 'Everything unlocked!') : L(xp + '/' + need + ' điểm · cấp ' + (wl + 1) + ' mở: ' + nextOf(wl + 1), xp + '/' + need + ' XP · level ' + (wl + 1) + ' unlocks: ' + nextOf(wl + 1));
            out.mkWLvUp = !!w.lvUp; out.mkWLvUpText = w.lvUp ? L('LÊN CẤP ' + (w.lvUp >= this.MKW.max ? 'MAX' : w.lvUp) + '! Mở khóa ' + nextOf(w.lvUp), 'LEVEL ' + (w.lvUp >= this.MKW.max ? 'MAX' : w.lvUp) + '! Unlocked ' + nextOf(w.lvUp)) : '';
          }
        }
        // supermarket
        { const s = mk.shop || this.mkShopNew(), stp = s.step;
          out.mkShopDoor = stp === 'door'; out.mkShopAisle = stp === 'aisle'; out.mkShopScan = stp === 'scan';
          out.mkShopClose = this.mkShopClose; out.mkShopCloseLabel = stp === 'scan' && !s.thanks ? L('Quay lại kệ hàng', 'Back to the shelves') : L('Rời siêu thị', 'Leave the market');
          out.mkDoorCls = 'mk-door' + (s.open ? ' open' : ''); out.mkShopOpen = this.mkShopOpen;
          out.mkDoorSign = L('SIÊU THỊ CAPY', 'CAPY MARKET'); out.mkDoorOpenTag = L('MỞ CỬA', 'OPEN'); out.mkDoorTap = L('Chạm để mở', 'Tap to open');
          const A = this.MKS.aisles[s.aisle] || this.MKS.aisles[0];
          out.mkAisleCls = 'mk-aisle a-' + A[0] + (A[3] ? ' fridge' : '') + (s.dir ? (s.dir > 0 ? ' sr' : ' sl') + (s.aisle % 2) : '');
          out.mkAisleName = L(A[1], A[2]); out.mkAisleSwipe = this.mkAisleSwipe; out.mkAislePrev = this.mkAislePrev; out.mkAisleNext = this.mkAisleNext;
          out.mkPrevLabel = L('Quầy trước', 'Previous aisle'); out.mkNextLabel = L('Quầy sau', 'Next aisle');
          out.mkAisleItems = []; out.mkIsCombo = A[0] === 'combo'; out.mkNotCombo = !out.mkIsCombo;
          out.mkCombos = this.MKC.map((C) => { const sum = C[3].reduce((a, id) => a + this.mkFood(id)[3], 0), off = this.mkComboOff(C); return { name: L(C[1], C[2]), i1: this.mkFoodUrl(C[3][0]), i2: this.mkFoodUrl(C[3][1]), i3: this.mkFoodUrl(C[3][2]), old: '● ' + sum, price: '● ' + (sum - off), badge: '−' + C[4] + '%', cls: 'capy-btn mk-combo' + (C[5] ? ' special' : ''), add: this.mkComboFns[C[0]], aria: L('Bỏ vào giỏ: ', 'Add to basket: ') + L(C[1], C[2]) + ' · ' + (sum - off) + ' xu' }; });
          A[4].forEach((row) => { for (let k = 0; k < 4; k++) { const f = this.mkFood(row[k % row.length]); if (f) out.mkAisleItems.push({ icon: this.mkFoodUrl(f[0]), price: '● ' + f[3], add: this.mkShopAdd[f[0]], hold: this.mkHoldFns[f[0]], aria: L('Bỏ vào giỏ: ', 'Add to basket: ') + L(f[1], f[2]) + ' · ' + f[3] + ' xu' }); } });
          { const pk = s.peek ? this.mkFood(s.peek) : null; out.mkPeek = !!pk && stp === 'aisle'; out.mkPeekName = pk ? L(pk[1], pk[2]) : ''; out.mkPeekIcon = pk ? this.mkFoodUrl(pk[0]) : ''; out.mkPeekPrice = pk ? L('Giá: ', 'Price: ') + pk[3] + ' xu' + (pk[6] === 'drink' ? L(' · nước uống', ' · drink') : '') : ''; }
          out.mkHoldHint = L('Mẹo: ấn giữ thật lâu vào một món để xem tên món đó', 'Tip: press and hold an item to see its name');
          out.mkAisleDots = this.MKS.aisles.map((x, i) => ({ cls: 'mk-adot' + (i === s.aisle ? ' on' : '') }));
          out.mkCartCount = mk.cart.length + '/5'; out.mkTotalLabel = L('Tổng ', 'Total ') + total;
          out.mkPayCls = 'capy-btn mk-pay' + (mk.cart.length >= 3 ? ' go' : ''); out.mkShopOk = this.mkShopOk;
          out.mkShopHint = L('Chạm món trên kệ để bỏ vào giỏ (3–5 món), chạm món trong giỏ để bỏ ra. Bấm ‹ › hoặc vuốt để sang quầy khác. Xong thì bấm ✓.', 'Tap an item on the shelf to put it in the basket (3–5 items); tap one in the basket to take it out. Use ‹ › or swipe for other aisles. Tap ✓ when done.');
          out.mkCashierUrl = this.pxUrl('cashier', this.MKS.cashier);
          out.mkScanIdle = stp === 'scan' && !s.thanks && !s.bill.length; out.mkScanBill = stp === 'scan' && !s.thanks && s.bill.length > 0; out.mkThanks = !!s.thanks;
          out.mkScanHere = L('Quét tại đây!', 'Scan here!'); out.mkBillTitle = L('Hóa đơn', 'Receipt'); out.mkTotalWord = L('Tổng', 'Total'); out.mkThanksText = L('Cảm ơn bạn!!', 'Thank you!!');
          { const bi = s.bill.map((i) => s.items[i]), bt = s.bill.map((i) => (s.tags || [])[i]), groups = [], byKey = {};
            bi.forEach((id, k) => { const C = this.mkComboOf(bt[k]), key = C ? 'c:' + C[0] : 'f:' + id;
              if (!byKey[key]) { byKey[key] = { key, C, id, ids: [], tags: [] }; groups.push(byKey[key]); }
              byKey[key].ids.push(id); byKey[key].tags.push(bt[k] || null); });
            out.mkBill = groups.map((g) => { const f = this.mkFood(g.id); return { name: g.C ? L(g.C[1], g.C[2]) : L(f[1], f[2]), qty: 'x' + g.ids.length, price: '● ' + this.mkCartTotal(g.ids, g.tags), cls: 'mk-billrow' + (g.C ? ' combo' : '') }; });
            out.mkBillTotal = '● ' + this.mkCartTotal(bi, bt); }
          out.mkScanItems = s.thanks ? [] : s.items.map((id, i) => ({ id, i })).filter((x) => s.bill.indexOf(x.i) < 0).map((x) => { const f = this.mkFood(x.id); return { icon: this.mkFoodUrl(x.id), scan: this.mkScanFns[x.i], drag: this.mkScanDrag[x.i], aria: L('Quét ', 'Scan ') + L(f[1], f[2]) }; });
          out.mkScanHint = s.thanks ? L('Đã trả ' + (s.paid || 0) + ' xu. Chuẩn bị lên sóng…', 'Paid ' + (s.paid || 0) + ' coins. Going live…') : L('Kéo từng món lên máy quét màu đỏ (hoặc chạm vào món) để tính tiền.', 'Drag each item onto the red scanner (or tap it) to ring it up.');
        }
        { const r = mk.liveEnd; out.mkLiveEnd = !!r; out.mkEndTitle = L('Kết thúc phát trực tiếp', 'Stream ended'); out.mkEndTake = this.mkEndTake; out.mkEndBtn = L('Nhận thưởng', 'Collect');
          out.mkEndViewers = r ? L('👁 ' + r.viewers.toLocaleString('vi-VN') + ' người xem', '👁 ' + r.viewers.toLocaleString('en-US') + ' viewers') : '';
          out.mkEndEarned = r ? L('Tiền ăn đã nhận: +' + r.earned + ' xu', 'Earned from eating: +' + r.earned + ' coins') : '';
          out.mkEndBonus = r ? L('Thưởng người xem: +' + r.bonus + ' xu', 'Viewer bonus: +' + r.bonus + ' coins') : ''; }
        out.mkSceneCls = 'mk-scene' + (e.mart ? ' mart' : '') + (e.plates.some((p) => p.icy && p.done < p.bites) || mk.emote === 'cold' ? ' icy' : ''); out.mkQuickOn = !!(e.mart && mk.live); out.mkQuickLabel = L('Bình luận nhanh', 'Quick comments'); out.mkQuick = this.MKQ.map((q, i) => ({ text: L(q[0], q[1]), say: this.mkQuickFns[i] })); out.mkPlatesCls = 'mk-plates' + (e.plates.length > 3 ? ' many' : '');
        // sell
        out.mkSellTitle = L('Bạn muốn bán gì?', 'What will you sell?');
        out.mkStartJelly = this.mkStartJelly; out.mkStartTea = this.mkStartTea;
        out.mkJellyBtn = L('Làm thạch', 'Make jelly'); out.mkJellySub = L('Live stream làm thạch theo yêu cầu người xem · tới 60 xu + quà', 'Live-stream jelly for your viewers · up to 60 coins + gifts');
        out.mkTeaBtn = L('Bán trà sữa', 'Sell milk tea'); out.mkTeaSub = L('Pha từng bước theo khách gọi · tới 40 xu · Cấp ' + ((mk.tlv || 1) >= this.mkTeaMax ? 'MAX' : (mk.tlv || 1)), 'Make it step by step · up to 40 coins · Level ' + ((mk.tlv || 1) >= this.mkTeaMax ? 'MAX' : (mk.tlv || 1)));
        out.mkJellyIcon = this.mkJellyUrl('dau', 'tim'); out.mkTeaIcon = this.mkTeaUrl({ b: 'truyenthong', f: 3, bot: 'tranchau', ice: 2, top: 'whipping', lid: true, straw: true });
        // jelly
        const j = mk.jelly, lv = mk.live;
        out.mkLive = !!lv; out.mkLiveTitle = lv && lv.kind === 'mart' ? L('Trực tiếp: Ăn uống tại siêu thị, tham gia cùng tôi!!', 'Live: eating at the market, join me!!') : L('Cùng nấu và thưởng thức món ngon tại nhà!', 'Cooking and tasting yummy food at home!');
        out.mkViewers = lv ? lv.viewers.toLocaleString('vi-VN') : '';
        out.mkChat = lv ? lv.chat.map((c) => ({ cls: c.me ? 'mk-chat me' : 'mk-chat', name: c.name, text: c.text })) : [];
        out.mkFx = lv ? lv.fx.map((x) => ({ cls: x.cls, ch: x.ch })) : [];
        out.mkGift = !!(lv && lv.gift); out.mkGiftText = lv && lv.gift ? L(lv.gift.name + ': Tôi có món quà cho bạn!', lv.gift.name + ': I have a gift for you!') : '';
        out.mkGiftAmt = lv && lv.gift ? lv.gift.amt + ' xu' : ''; out.mkGiftTake = this.mkGiftTake; out.mkGiftBtn = L('Nhận', 'Take');
        if (j) {
          const st = j.step, idx = this.mkJSteps.indexOf(st);
          out.mkJLive = st === 'live' || st === 'req'; out.mkJReq = st === 'req'; out.mkJKitchen = idx >= 0 && st !== 'rate'; out.mkJRate = st === 'rate';
          out.mkJDots = this.mkJSteps.map((x, i) => ({ cls: 'mk-dot2' + (i < idx ? ' done' : i === idx ? ' now' : '') }));
          out.mkJGo = this.mkJellyGo; out.mkJGoLabel = L('Làm thạch', 'Make jelly'); out.mkJQuit = this.mkJQuit; out.mkJQuitLabel = L('← Thôi, không làm', '← Not now');
          out.mkMe0 = this.mkPersonUrl(0, false);
          if (j.req) {
            const r = j.req, F = this.MK.flavors.find((x) => x[0] === r.f), M = this.MK.molds.find((x) => x[0] === r.m), T = this.mkJTop(r.t);
            out.mkReqTitle = L('Yêu cầu từ người xem', 'Request from a viewer'); out.mkReqName = r.name;
            out.mkReqImg = this.mkJellyTopUrl(r.f, r.m, r.t);
            out.mkReqText = L('Thạch ' + F[1].toLowerCase() + ', khuôn ' + M[1].toLowerCase() + ', trang trí ' + T[1].toLowerCase(), F[2] + ' jelly, ' + M[2].toLowerCase() + ' mould, ' + T[2].toLowerCase() + ' on top');
            out.mkReqReward = L('Phần thưởng: tới 60 xu + quà của người xem', 'Reward: up to 60 coins + viewer gifts');
            out.mkReqOk = this.mkJellyAccept; out.mkReqOkLabel = L('Nhận làm', 'Accept');
            out.mkReqMini = this.mkJellyTopUrl(r.f, r.m, r.t);
          }
          out.mkJMold = st === 'mold'; out.mkJPour = st === 'pour'; out.mkJCool = st === 'cool'; out.mkJFlip = st === 'flip'; out.mkJTop = st === 'top';
          out.mkJPrompt = { mold: j.mSel ? L('Đúng khuôn rồi thì bấm ✓ xanh, chọn lại cũng được', 'Right mould? Tap the green ✓, or pick again') : L('Bước 1: Chọn khuôn', 'Step 1: Pick a mould'), pour: j.f ? (j.pouring ? L('Đang đổ thạch…', 'Pouring…') : L('Đổ xong! Bấm ✓ để tiếp', 'Poured! Tap ✓ to go on')) : j.fSel ? L('Đúng vị rồi thì bấm ✓ xanh để đổ, chọn lại cũng được', 'Right flavour? Tap the green ✓ to pour, or pick again') : L('Bước 2: Chọn một chai vị thạch', 'Step 2: Pick a flavour bottle'),
            cool: j.cool >= 100 ? L('Thạch đã đông!', 'The jelly is set!') : L('Bước 3: Bấm quạt liên tục để làm lạnh', 'Step 3: Tap the fan again and again to chill it'),
            flip: L('Bước 4: Chạm vào khuôn để lật thạch ra đĩa', 'Step 4: Tap the mould to flip the jelly onto the plate'), top: L('Bước 5: Chọn đồ trang trí rồi bấm ✓', 'Step 5: Pick a topping, then tap ✓') }[st] || '';
          out.mkJMolds = this.MK.molds.map((M) => { const ok = this.mkHas('m', M[0]); return { icon: this.mkMoldUrl(M[0]), name: L(M[1], M[2]), pick: this.mkJMoldFns[M[0]], cls: 'capy-btn mk-btl big' + (j.mSel === M[0] ? ' on' : '') + (ok ? '' : ' lock'), tag: ok ? '' : L('🔒 Cấp ' + this.mkUnlockLv['m:' + M[0]], '🔒 Lv ' + this.mkUnlockLv['m:' + M[0]]) }; });
          out.mkJBottles = this.MK.flavors.map((F) => { const ok = this.mkHas('f', F[0]); return { icon: this.mkBottleUrl(F[0]), name: L(F[1], F[2]), pick: this.mkJBottleFns[F[0]], cls: 'capy-btn mk-btl' + ((j.f || j.fSel) === F[0] ? ' on' : '') + (ok ? '' : ' lock'), tag: ok ? '' : L('🔒 Cấp ' + this.mkUnlockLv['f:' + F[0]], '🔒 Lv ' + this.mkUnlockLv['f:' + F[0]]) }; });
          { const lvl = mk.lv || 1, max = lvl >= this.mkLvMax, need = this.mkLvNeed(lvl), xp = mk.xp || 0;
            out.mkLvTitle = max ? L('Cấp MAX', 'Level MAX') : L('Cấp ' + lvl, 'Level ' + lvl);
            out.mkLvBarCls = 'mk-bar-in w' + (max ? 100 : Math.min(100, Math.round(xp * 10 / need) * 10));
            out.mkLvText = max ? L('Đã mở khóa tất cả vị, khuôn và đồ trang trí!', 'Every flavour, mould and topping unlocked!') : L(xp + '/' + need + ' điểm · lên cấp mở 1 vị + 1 khuôn + 1 đồ trang trí mới', xp + '/' + need + ' XP · level up for 1 new flavour, mould and topping');
            out.mkLvCount = L('Vị ' + this.MK.flavors.filter((F) => this.mkHas('f', F[0])).length + '/' + this.MK.flavors.length + ' · Khuôn ' + this.MK.molds.filter((M) => this.mkHas('m', M[0])).length + '/' + this.MK.molds.length + ' · Trang trí ' + this.MKJ.tops.filter((T) => this.mkHas('t', T[0])).length + '/' + this.MKJ.tops.length, 'Flavours ' + this.MK.flavors.filter((F) => this.mkHas('f', F[0])).length + '/' + this.MK.flavors.length + ' · Moulds ' + this.MK.molds.filter((M) => this.mkHas('m', M[0])).length + '/' + this.MK.molds.length + ' · Toppings ' + this.MKJ.tops.filter((T) => this.mkHas('t', T[0])).length + '/' + this.MKJ.tops.length);
            const nx = this.MKLV.flav[lvl - 1], nm = this.MKLV.mold[lvl - 1], nt = this.MKLV.top[lvl - 1];
            out.mkLvNext = max ? '' : L('Cấp ' + (lvl + 1) + ' mở: vị ' + nx[1] + ', khuôn ' + nm[1] + ', ' + nt[1].toLowerCase(), 'Level ' + (lvl + 1) + ' unlocks: ' + nx[2] + ', ' + nm[2] + ' mould, ' + nt[2].toLowerCase()); out.mkLvHasNext = !max;
            out.mkJLvUp = !!j.lvUp; const uf = j.lvUp ? this.MKLV.flav[j.lvUp - 2] : null, um = j.lvUp ? this.MKLV.mold[j.lvUp - 2] : null, ut = j.lvUp ? this.MKLV.top[j.lvUp - 2] : null;
            out.mkJLvUpText = j.lvUp ? L('LÊN CẤP ' + (j.lvUp >= this.mkLvMax ? 'MAX' : j.lvUp) + '! Mở khóa vị ' + uf[1] + ', khuôn ' + um[1] + ' và ' + ut[1].toLowerCase(), 'LEVEL ' + (j.lvUp >= this.mkLvMax ? 'MAX' : j.lvUp) + '! Unlocked ' + uf[2] + ' flavour, ' + um[2] + ' mould and ' + ut[2].toLowerCase()) : '';
            out.mkJLvUpImg = j.lvUp ? this.mkJellyTopUrl(uf[0], um[0], ut[0]) : '';
            out.mkJXpGain = j.xpGain ? L('+' + j.xpGain + ' điểm kinh nghiệm', '+' + j.xpGain + ' XP') : ''; out.mkJHasXp = !!j.xpGain;
          }

          out.mkJMoldImg = j.m ? this.mkMoldUrl(j.m) : ''; out.mkJJelly = j.m && j.f ? this.mkJellyUrl(j.f, j.m) : '';
          out.mkJHasJelly = !!(j.f && j.m); out.mkJFillCls = 'mk-bigj' + (j.pouring ? ' filling' : '');
          out.mkJPouring = !!j.pouring; out.mkJBottleNow = j.f ? this.mkBottleUrl(j.f) : ''; out.mkJStreamCls = 'mk-stream st-' + (j.f || 'dau');
          out.mkJCanOk = !!((j.f && !j.pouring) || (!j.f && j.fSel)); out.mkJMoldOk = this.mkJMoldOk; out.mkJMoldCanOk = st === 'mold' && !!j.mSel; out.mkJPourOk = this.mkJPourOk;
          out.mkJCoolW = 'mk-bar-in w' + Math.round(j.cool / 10) * 10; out.mkJFrostCls = 'mk-frost fr' + Math.round(j.cool / 10) * 10; out.mkJFan = this.mkJFan; out.mkJFanLabel = L('❄ Quạt lạnh', '❄ Fan');
          out.mkJFlipFn = this.mkJFlip; out.mkJFlipCls = 'capy-btn mk-flipmold' + (j.flipping ? ' go' : ''); out.mkJFlipAria = L('Lật khuôn', 'Flip the mould');
          out.mkJTops = this.MKJ.tops.map((T) => { const ok = this.mkHas('t', T[0]); return { icon: this.mkJTopIcon(T[0]), name: L(T[1], T[2]), pick: this.mkJTopFns[T[0]], cls: 'capy-btn mk-btl' + (j.t === T[0] ? ' on' : '') + (ok ? '' : ' lock'), tag: ok ? '' : L('🔒 Cấp ' + this.mkUnlockLv['t:' + T[0]], '🔒 Lv ' + this.mkUnlockLv['t:' + T[0]]) }; });
          out.mkJTopImg = j.f && j.m ? this.mkJellyTopUrl(j.f, j.m, j.t) : ''; out.mkJTopOk = this.mkJTopOk;
          out.mkJRateTitle = [L('Cố lên lần sau!', 'Better luck next time!'), L('Tạm được!', 'Not bad!'), L('Tốt lắm!', 'Great!'), L('Hoàn hảo!', 'Perfect!')][j.score || 0];
          out.mkJRateText = L('Đúng ' + (j.score || 0) + '/3 yêu cầu (vị, khuôn, trang trí) · thưởng ' + j.reward + ' xu khi ăn hết trên sóng live', (j.score || 0) + '/3 right (flavour, mould, topping) · ' + j.reward + ' coins once you eat it live');
          out.mkJServe = this.mkJServe; out.mkJServeLabel = L('Lên sóng ăn thử!', 'Eat it live!'); out.mkJRateCls = 'mk-rate s' + (j.score || 0);
        }
        // tea
        const t = mk.tea;
        if (t && t.v2) {
          const o = t.order, B = this.MKT.bases.find((x) => x[0] === o.b), O = this.MKT.bots.find((x) => x[0] === o.bot), U = this.MKT.tops.find((x) => x[0] === o.top), st = t.step, idx = this.MKT.steps.indexOf(st);
          out.mkTeaCust = this.mkPersonUrl(t.cust, false);
          out.mkT2OrderTitle = L('Khách gọi:', 'Order:');
          out.mkT2Order = L(B[1] + ' · ' + O[1] + ' · ' + (U ? 'trên: ' + U[1] : 'không topping trên'), B[2] + ' · ' + O[2] + ' · ' + (U ? 'top: ' + U[2] : 'no top topping'));
          out.mkT2OrderImg = this.mkTeaUrl({ b: o.b, f: 3, bot: o.bot, ice: 3, top: o.top, lid: true, straw: true });
          out.mkT2Dots = this.MKT.steps.map((x, i) => ({ cls: 'mk-dot2' + (st === 'done' || i < idx ? ' done' : i === idx ? ' now' : '') }));
          out.mkT2Cup = t.got ? this.mkTeaUrl(t) : ''; out.mkT2HasCup = !!t.got;
          out.mkT2CupCls = 'mk-bigcup' + (t.busy ? ' bump' : '');
          out.mkT2Prompt = { cup: L('Bước 1: Lấy một cái ly', 'Step 1: Take a cup'), tea: t.b ? L('Đúng loại trà rồi thì bấm ✓ xanh, chọn lại cũng được', 'Right tea? Tap the green ✓, or pick again') : L('Bước 2: Chọn loại trà sữa', 'Step 2: Pick the milk tea'), scoop: L('Bước 3: Múc trà sữa vào ly (' + t.f + '/3)', 'Step 3: Scoop the tea into the cup (' + t.f + '/3)'),
            bot: t.bot ? L('Đúng topping rồi thì bấm ✓ xanh, chọn lại cũng được', 'Right topping? Tap the green ✓, or pick again') : L('Bước 4: Chọn topping cho vào ly', 'Step 4: Add a topping to the cup'), ice: L('Bước 5: Cho đá (' + t.ice + '/3)', 'Step 5: Add ice (' + t.ice + '/3)'), top: t.top == null ? L('Bước 6: Topping phía trên (nếu khách gọi)', 'Step 6: Top topping (if ordered)') : L('Đúng rồi thì bấm ✓ xanh để tiếp, chọn lại cũng được', 'Happy with it? Tap the green ✓, or pick again'),
            lid: L('Bước 7: Đóng nắp', 'Step 7: Put the lid on'), straw: L('Bước 8: Cắm ống hút', 'Step 8: Add the straw'), done: '' }[st] || '';
          out.mkT2SCup = st === 'cup'; out.mkT2STea = st === 'tea'; out.mkT2SScoop = st === 'scoop'; out.mkT2SBot = st === 'bot'; out.mkT2SIce = st === 'ice'; out.mkT2STop = st === 'top'; out.mkT2SLid = st === 'lid'; out.mkT2SStraw = st === 'straw'; out.mkT2Done = st === 'done'; out.mkT2Work = st !== 'done';
          out.mkT2CupFn = this.mkTCup; out.mkT2CupLabel = L('Lấy ly', 'Take a cup'); out.mkT2EmptyCup = this.mkTeaUrl({});
          const lockTag = (lv) => (lv <= (mk.tlv || 1) ? '' : L('🔒 Cấp ' + lv, '🔒 Lv ' + lv));
          out.mkT2Bases = this.MKT.bases.map((x) => ({ icon: this.mkPotUrl(x[0]), name: L(x[1].replace('Trà sữa ', ''), x[2].replace(' milk tea', '')), pick: this.mkTBaseFns[x[0]], cls: 'capy-btn mk-btl' + (t.b === x[0] ? ' on' : '') + (x[4] <= (mk.tlv || 1) ? '' : ' lock'), tag: lockTag(x[4]) }));
          out.mkT2Scoop = this.mkTScoop; out.mkT2ScoopLabel = L('🥄 Múc trà sữa', '🥄 Scoop'); out.mkT2LadleCls = 'mk-ladle l' + ((t.ladle || 0) % 2);
          out.mkT2Bots = this.MKT.bots.map((x) => ({ icon: this.mkBotUrl(x[0]), name: L(x[1], x[2]), pick: this.mkTBotFns[x[0]], cls: 'capy-btn mk-btl' + (t.bot === x[0] ? ' on' : '') + (x[6] <= (mk.tlv || 1) ? '' : ' lock'), tag: lockTag(x[6]) }));
          out.mkT2Ice = this.mkTIce; out.mkT2IceLabel = L('🧊 Cho đá', '🧊 Add ice');
          out.mkT2Tops = this.MKT.tops.map((x) => ({ icon: this.mkTopUrl2(x[0]), name: L(x[1], x[2]), pick: this.mkTTopFns[x[0]], cls: 'capy-btn mk-btl' + (t.top === x[0] ? ' on' : '') + (x[5] <= (mk.tlv || 1) ? '' : ' lock'), tag: lockTag(x[5]) }));
          out.mkT2NoTop = this.mkTNoTop; out.mkT2NoTopLabel = L('Không thêm', 'No top topping'); out.mkT2NoTopCls = 'capy-btn mk-btl' + (t.top === '' ? ' on' : ''); out.mkT2TopOk = this.mkTStepOk; out.mkT2CanTopOk = !t.busy && ((st === 'top' && t.top != null) || (st === 'tea' && !!t.b) || (st === 'bot' && !!t.bot));
          out.mkT2Lid = this.mkTLid; out.mkT2LidLabel = L('Đóng nắp', 'Put the lid on'); out.mkT2Straw = this.mkTStraw; out.mkT2StrawLabel = L('Cắm ống hút', 'Add the straw');
          out.mkT2Quit = this.mkTQuit; out.mkT2QuitLabel = L('← Thôi, không pha', '← Not now');
          out.mkT2RateTitle = [L('Cố lên lần sau!', 'Better luck next time!'), L('Tạm được!', 'Not bad!'), L('Tốt lắm!', 'Great!'), L('Hoàn hảo!', 'Perfect!')][t.score || 0];
          out.mkT2RateCls = 'mk-rate s' + (t.score || 0);
          out.mkT2RateText = L('Đúng ' + (t.score || 0) + '/3 (trà, topping, topping trên) · khách trả ' + (t.reward || 0) + ' xu khi uống xong', (t.score || 0) + '/3 right (tea, topping, top) · ' + (t.reward || 0) + ' coins once they finish');
          out.mkT2Serve = this.mkServeTea; out.mkT2ServeLabel = L('Mang ra cho khách', 'Serve it');
          out.mkT2HasXp = !!t.xpGain; out.mkT2Xp = L('+' + (t.xpGain || 0) + ' điểm kinh nghiệm', '+' + (t.xpGain || 0) + ' XP');
          const tl = mk.tlv || 1, tmax = tl >= this.mkTeaMax, tneed = this.mkLvNeed(tl), txp = mk.txp || 0;
          out.mkT2LvUp = !!t.lvUp;
          if (t.lvUp) { const ub = this.MKT.bases.find((x) => x[4] === t.lvUp), uo = this.MKT.bots.find((x) => x[6] === t.lvUp), uu = this.MKT.tops.find((x) => x[5] === t.lvUp);
            out.mkT2LvUpText = L('LÊN CẤP ' + (t.lvUp >= this.mkTeaMax ? 'MAX' : t.lvUp) + '! Mở khóa ' + ub[1] + ', ' + uo[1] + ' và ' + uu[1], 'LEVEL ' + (t.lvUp >= this.mkTeaMax ? 'MAX' : t.lvUp) + '! Unlocked ' + ub[2] + ', ' + uo[2] + ' and ' + uu[2]);
            out.mkT2LvUpImg = this.mkTeaUrl({ b: ub[0], f: 3, bot: uo[0], ice: 2, top: uu[0], lid: true, straw: true }); }
          out.mkT2LvTitle = tmax ? L('Trà sữa · Cấp MAX', 'Milk tea · Level MAX') : L('Trà sữa · Cấp ' + tl, 'Milk tea · Level ' + tl);
          out.mkT2LvBar = 'mk-bar-in w' + (tmax ? 100 : Math.min(100, Math.round(txp * 10 / tneed) * 10));
          out.mkT2LvText = tmax ? L('Đã mở khóa tất cả trà, topping và topping trên!', 'Every tea and topping unlocked!') : L(txp + '/' + tneed + ' điểm · lên cấp mở 1 trà + 1 topping + 1 topping trên', txp + '/' + tneed + ' XP · level up for 1 tea, 1 topping and 1 top topping');
          if (!tmax) { const nb = this.MKT.bases.find((x) => x[4] === tl + 1), no = this.MKT.bots.find((x) => x[6] === tl + 1), nu = this.MKT.tops.find((x) => x[5] === tl + 1); out.mkT2LvNext = L('Cấp ' + (tl + 1) + ' mở: ' + nb[1] + ', ' + no[1] + ', ' + nu[1], 'Level ' + (tl + 1) + ' unlocks: ' + nb[2] + ', ' + no[2] + ', ' + nu[2]); } else out.mkT2LvNext = '';
          out.mkT2LvHasNext = !tmax;
        }
        out.mkShake = this.mkShake; out.mkServeTea = this.mkServeTea; out.mkServeTeaLabel = L('Đưa cho khách', 'Serve it');
        out.mkTeaStep1 = L('1. Chọn loại trà sữa', '1. Pick the milk tea'); out.mkTeaStep2 = L('2. Chọn topping', '2. Pick a topping'); out.mkTeaStep3 = L('3. Lắc đều 5 lần', '3. Shake it 5 times');
        return out;
      })(),
      openMerge: this.openMerge, closeMerge: this.closeMerge, mBuy: this.mBuy, mBuyXu: this.mBuyXu, mBuyGemLabel: this.L('10 xu', '10 coins'), mBuyXuLabel: this.L('10 kim cương', '10 diamonds'), mFight: this.mFight, mContinue: this.mContinue,
      mCoins: String(g.coins), mLevel: String(g.level), mMsg: g.msg || '',
      mCells: g.board.map((t, i) => {
        const T = this.mTiers[t];
        const size = t ? 44 + Math.min(t, 5) * 8 : 0;
        return { bcls: T && T.bcls ? T.bcls : '', scls: T && T.scls ? T.scls : '', filled: !!t, color: T ? T.color : '', dark: T ? T.dark : '', eye: T ? T.eye : '#3b2a52', stripes: T ? T.stripes : 'M0 0', sc: T ? T.sc : '#ffffff', fx: T ? T.fx : '', aura: T ? T.aura : '', size: String(size), sizeH: String(Math.round(size * 10 / 12)),
          label: T ? this.L('Bậc ', 'Tier ') + t + ' · ' + this.nm(T) : '', tap: this.mTapFns[i], cls: g.sel === i ? 'm-sel' : '', hop: g.battle && t ? 'm-hop' : '',
          aria: T ? this.L('Ô ', 'Square ') + (i + 1) + this.L(': chiến binh ', ': ') + this.nm(T) + this.L('', ' warrior') + (g.sel === i ? this.L(' (đang chọn)', ' (selected)') : '') : this.L('Ô ', 'Square ') + (i + 1) + this.L(': trống', ': empty') };
      }),
      mMonName: this.monName(g.level), mMonColor: this.mMonColors[g.level - 1], mMonCls: b ? 'm-wobble' : '',
      mMonHpText: f(mon.hp + 25), mMonAtk: f(mon.atk),
      mTeamCount: String(team.count), mTeamHp: f(mon.hp), mTeamAtk: f(team.atk),
      mBattling: !!b, mBMon: b ? f(b.mon) : '0', mBMonMax: b ? f(b.monMax) : '1', mBTeam: b ? f(b.team) : '0', mBTeamMax: b ? f(b.teamMax) : '1',
      mBMonText: b ? f(b.mon) + ' / ' + f(b.monMax) : '', mBTeamText: b ? f(b.team) + ' / ' + f(b.teamMax) : '', mBLog: b ? b.log : '',
      mHasResult: !!r, mResultTitle: r ? r.title : '', mResultText: r ? r.text : '',
      mCanFight: !b && !r,
      mShp: this.mShapes[g.level - 1], mBShp: this.mShapes[(b && b.lvl ? b.lvl : g.level) - 1],
      mCanTap: !!b && !b.over && !r, mArmed: !!(b && b.armed), mNotArmed: !(b && b.armed) && !g.tutDone, mTap15: this.mTap15,
      mShowArena: !!b || !!r, mBMonName: b ? b.name : '', mBMonColor: b ? b.color : '#c9b6ff', mArenaUnits: arenaUnits,
      mMonArena: b && b.over === 'win' ? 'm-dead' : ph === 'team' ? 'm-mhurt-' + par : ph === 'mon' ? 'm-lunge-' + par : 'm-idle',
      mPopMon: ph === 'team' ? b.pop : '', mPopMonCls: ph === 'team' && !b.over ? 'm-pop-' + par : (ph === 'team' && b.over ? '' : ''),
      mBurstCls: ph === 'team' && !(b && b.over) ? 'm-burst-' + par : '',
      mPopTeam: ph === 'mon' ? b.pop : '', mPopTeamCls: ph === 'mon' && !(b && b.over) ? 'm-pop-' + par : ''
    };
  }

  mStopBattle() { if (this.mTimer) { clearInterval(this.mTimer); this.mTimer = null; } if (this.mT0) { clearTimeout(this.mT0); this.mT0 = null; } }
}
