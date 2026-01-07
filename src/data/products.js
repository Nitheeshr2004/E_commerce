



const brandTemplates = {
  Apple: {
    Phones: [
      { model: 'iPhone 17', basePrice: 1099, images: ['Assets/Phones/Apple/17_Series/17_Full_view.webp'] },
      { model: 'iPhone 17 Air', basePrice: 999, images: ['Assets/Phones/Apple/17_Series/17Air_Full_view.jpg'] },
      { model: 'iPhone 17 Pro', basePrice: 1299, images: ['Assets/Phones/Apple/17_Series/17Pro_Full_view.webp'] },
      { model: 'iPhone 17 Pro Max', basePrice: 1399, images: ['Assets/Phones/Apple/17_Series/17Pro_Full_view.webp'] },

      { model: 'iPhone 16', basePrice: 999, images: ['Assets/Phones/Apple/16_Series/16_Full_view.webp'] },
      { model: 'iPhone 16 e', basePrice: 949, images: ['Assets/Phones/Apple/16_Series/16e_Full_view.jpg'] },
      { model: 'iPhone 16 Pro', basePrice: 1199, images: ['Assets/Phones/Apple/16_Series/16Pro_Full_view.jpg'] },
      { model: 'iPhone 16 Pro Max', basePrice: 1299, images: ['Assets/Phones/Apple/16_Series/16Pro_Full_view.jpg'] },

      { model: 'iPhone 15', basePrice: 799, images: ['Assets/Phones/Apple/15_Series/15_Full_view.jpg'] },
      { model: 'iPhone 15 Plus', basePrice: 899, images: ['Assets/Phones/Apple/15_Series/15_Full_view.jpg'] },
      { model: 'iPhone 15 Pro', basePrice: 999, images: ['Assets/Phones/Apple/15_Series/15Pro_Full_view.jpg'] },
      { model: 'iPhone 15 Pro Max', basePrice: 1099, images: ['Assets/Phones/Apple/15_Series/15Pro_Full_view.jpg'] },

      { model: 'iPhone 14', basePrice: 699, images: ['Assets/Phones/Apple/14_Series/14_Full_view.webp'] },
      { model: 'iPhone 14 Plus', basePrice: 799, images: ['Assets/Phones/Apple/14_Series/14_Full_view.webp'] },
      { model: 'iPhone 14 Pro', basePrice: 899, images: ['Assets/Phones/Apple/14_Series/14Pro_Full_view.webp'] },
      { model: 'iPhone 14 Pro Max', basePrice: 999, images: ['Assets/Phones/Apple/14_Series/14Pro_Full_view.webp'] },

      { model: 'iPhone 13', basePrice: 599, images: ['Assets/Phones/Apple/13_Series/13_Full_view.webp'] },
      { model: 'iPhone 13 mini', basePrice: 549, images: ['Assets/Phones/Apple/13_Series/13_Full_view.webp'] },
      { model: 'iPhone 13 Pro', basePrice: 749, images: ['Assets/Phones/Apple/13_Series/13Pro_Full_view.webp'] },
      { model: 'iPhone 13 Pro Max', basePrice: 849, images: ['Assets/Phones/Apple/13_Series/13Pro_Full_view.webp'] },

      { model: 'iPhone 12', basePrice: 499, images: ['Assets/Phones/Apple/12_Series/12_Full_view.jpg'] },
      { model: 'iPhone 12 mini', basePrice: 449, images: ['Assets/Phones/Apple/12_Series/12_Full_view.jpg'] },
      { model: 'iPhone 12 Pro', basePrice: 649, images: ['Assets/Phones/Apple/12_Series/12Pro_Full_view.jpg'] },
      { model: 'iPhone 12 Pro Max', basePrice: 749, images: ['Assets/Phones/Apple/12_Series/12Pro_Full_view.jpg'] },

      { model: 'iPhone 11', basePrice: 429, images: ['Assets/Phones/Apple/11_Series/11_Full_view.jpg'] },
      { model: 'iPhone 11 Pro', basePrice: 529, images: ['Assets/Phones/Apple/11_Series/11Pro_Full_view.jpg'] },
      { model: 'iPhone 11 Pro Max', basePrice: 629, images: ['Assets/Phones/Apple/11_Series/11_Full_view.jpg'] },

      { model: 'iPhone X', basePrice: 399, images: ['Assets/Phones/Apple/X_Series/X_Full_view.jpg'] },
      { model: 'iPhone XR', basePrice: 379, images: ['Assets/Phones/Apple/X_Series/XR_Full_view.avif'] },
      { model: 'iPhone XS', basePrice: 429, images: ['Assets/Phones/Apple/X_Series/XS_Full_view.jpg'] },
      { model: 'iPhone XS Max', basePrice: 479, images: ['Assets/Phones/Apple/X_Series/XS_Full_view.jpg'] },
    ],
    Laptops: [
      {
        model: 'MacBook Air M3',
        basePrice: 1199,
        images: [
          'Assets/Laptops/Apple/3_Full_view.jpg',
          'Assets/Laptops/Apple/3_Full_view.jpg',
        ],
      },
      {
        model: 'MacBook Pro 14" M3',
        basePrice: 1799,
        images: [
          'Assets/Laptops/Apple/3_Full_view.jpg',
          'Assets/Laptops/Apple/3_Full_view.jpg',
        ],
      },
      {
        model: 'MacBook Pro 16" M3',
        basePrice: 2399,
        images: [
          'Assets/Laptops/Apple/3_Full_view.jpg',
        ],
      },
    ],
    Tablets: [
      {
        model: 'iPad Pro 13',
        basePrice: 1299,
        images: [
          'Assets/Tablets/Apple/Ipad13.jpg',
        ],
      },
      {
        model: 'iPad Air',
        basePrice: 699,
        images: [
          'Assets/Tablets/Apple/Ipad13.jpg',
          'Assets/Tablets/Apple/Ipad13.jpg',
        ],
      },
      {
        model: 'iPad Mini',
        basePrice: 499,
        images: [
          'Assets/Tablets/Apple/Ipad13.jpg',
          'Assets/Tablets/Apple/Ipad13.jpg',
        ],
      },
    ],
    Wearables: [
      {
        model: 'Apple Watch Ultra 2',
        basePrice: 799,
        images: [
          'Assets/Watches/Apples/Ultra_Full_view.jpg',
        ],
      },
      {
        model: 'Apple Watch Series 10',
        basePrice: 499,
        images: [
          'Assets/Watches/Apples/Ultra_Full_view.jpg',
          'Assets/Watches/Apples/Ultra_Full_view.jpg',
        ],
      },
      {
        model: 'AirPods Pro 2',
        basePrice: 249,
        images: [
          'Assets/Wireless_Buds/Apple/Airpods3.jpg',
          'Assets/Wireless_Buds/Apple/Airpods3.jpg',
        ],
      },
      {
        model: 'AirPods Max',
        basePrice: 549,
        images: [
          'Assets/Wireless_Buds/Apple/Headset.jpg',
          'Assets/Wireless_Buds/Apple/Headset.jpg',
        ],
      },
    ],
  },
  Samsung: {
    Phones: [
      // Galaxy S Series
      { model: 'Galaxy S24', basePrice: 899, images: ['../Assets/Phones/Samsung/S 24 Series/S24/S24_Full_view.jpg'] },
      { model: 'Galaxy S24 Plus', basePrice: 999, images: ['../Assets/Phones/Samsung/S 24 Series/S24_PLUS/S24_PLUS_Full_view.jpg'] },
      { model: 'Galaxy S24 Ultra', basePrice: 1199, images: ['../Assets/Phones/Samsung/S 24 Series/S24 ULTRA/S24ULTRA_full.jpg'] },
      { model: 'Galaxy S23', basePrice: 799, images: ['../Assets/Phones/Samsung/S 23 Series/S23/S23_Front_view.jpg'] },
      { model: 'Galaxy S23 Plus', basePrice: 899, images: ['../Assets/Phones/Samsung/S 23 Series/S23_Plus/S23_Plus_Full_view.jpg'] },
      { model: 'Galaxy S23 Ultra', basePrice: 1099, images: ['../Assets/Phones/Samsung/S 23 Series/S23_Ultra/S23_Ultra_Full_view.jpg'] },
      { model: 'Galaxy S23 FE', basePrice: 699, images: ['../Assets/Phones/Samsung/S 23 Series/S23FE/S23_FE_Front_view.jpg'] },
      { model: 'Galaxy S22', basePrice: 699, images: ['../Assets/Phones/Samsung/S22 Series/S22/S22_Full_view.jpg'] },
      { model: 'Galaxy S22 Plus', basePrice: 799, images: ['../Assets/Phones/Samsung/S22 Series/S22_Plus/S22_Plus_Full_view.jpg'] },
      { model: 'Galaxy S22 Ultra', basePrice: 899, images: ['../Assets/Phones/Samsung/S22 Series/S22_Ultra/S22_Ultra_full_view.jpg'] },
      { model: 'Galaxy S21', basePrice: 599, images: ['../Assets/Phones/Samsung/S 24 Series/S24 ULTRA/S24ULTRA_full.jpg'] },
      { model: 'Galaxy S21 Plus', basePrice: 699, images: ['../Assets/Phones/Samsung/S 24 Series/S24 ULTRA/S24ULTRA_full.jpg'] },
      { model: 'Galaxy S21 Ultra', basePrice: 799, images: ['../Assets/Phones/Samsung/S 24 Series/S24 ULTRA/S24ULTRA_full.jpg'] },
      { model: 'Galaxy S21 FE', basePrice: 549, images: ['../Assets/Phones/Samsung/S 24 Series/S24 ULTRA/S24ULTRA_full.jpg'] },
      { model: 'Galaxy S20', basePrice: 549, images: ['../Assets/Phones/Samsung/S 24 Series/S24 ULTRA/S24ULTRA_full.jpg'] },
      { model: 'Galaxy S20 Plus', basePrice: 649, images: ['../Assets/Phones/Samsung/S 24 Series/S24 ULTRA/S24ULTRA_full.jpg'] },
      { model: 'Galaxy S20 Ultra', basePrice: 749, images: ['../Assets/Phones/Samsung/S 24 Series/S24 ULTRA/S24ULTRA_full.jpg'] },
      { model: 'Galaxy S20 FE', basePrice: 499, images: ['../Assets/Phones/Samsung/S 24 Series/S24 ULTRA/S24ULTRA_full.jpg'] },
      { model: 'Galaxy S10', basePrice: 449, images: ['../Assets/Phones/Samsung/S 24 Series/S24 ULTRA/S24ULTRA_full.jpg'] },
      { model: 'Galaxy S10 Plus', basePrice: 499, images: ['../Assets/Phones/Samsung/S 24 Series/S24 ULTRA/S24ULTRA_full.jpg'] },
      { model: 'Galaxy S10e', basePrice: 399, images: ['../Assets/Phones/Samsung/S 24 Series/S24 ULTRA/S24ULTRA_full.jpg'] },

      // Galaxy Z Fold
      { model: 'Galaxy Z Fold', basePrice: 1799, images: [' ../Assets/Phones/Samsung/Fold Series/Fold_1.jpg'] },
      { model: 'Galaxy Z Fold 2', basePrice: 1899, images: ['../Assets/Phones/Samsung/Fold Series/Fold_2.jpg'] },
      { model: 'Galaxy Z Fold 3', basePrice: 1899, images: ['../Assets/Phones/Samsung/Fold Series/Fold_3.png'] },
      { model: 'Galaxy Z Fold 4', basePrice: 1899, images: ['./Assets/Phones/Samsung/Fold Series/Fold_4.webp'] },
      { model: 'Galaxy Z Fold 5', basePrice: 1949, images: ['./Assets/Phones/Samsung/Fold Series/Fold_5.webp'] },

      // Galaxy Z Flip
      { model: 'Galaxy Z Flip', basePrice: 1099, images: ['./Assets/Phones/Samsung/Flip Series/Flip_1.jpg'] },
      { model: 'Galaxy Z Flip 3', basePrice: 1149, images: ['./Assets/Phones/Samsung/Flip Series/Flip_3.jpg'] },
      { model: 'Galaxy Z Flip 5', basePrice: 1199, images: ['./Assets/Phones/Samsung/Flip Series/Flip_4.jpg'] },
      { model: 'Galaxy Z Flip 4', basePrice: 1149, images: ['./Assets/Phones/Samsung/Flip Series/Flip_5.jpg'] },

      // Galaxy A Series
      { model: 'Galaxy A55', basePrice: 499, images: ['./Assets/Phones/Samsung/A_Series/A55_Full_view.webp'] },
      { model: 'Galaxy A35', basePrice: 449, images: ['./Assets/Phones/Samsung/A_Series/A55_Full_view.webp'] },
      { model: 'Galaxy A25', basePrice: 399, images: ['./Assets/Phones/Samsung/A_Series/A55_Full_view.webp'] },
      { model: 'Galaxy A15', basePrice: 299, images: ['./Assets/Phones/Samsung/A_Series/A55_Full_view.webp'] },
      { model: 'Galaxy A54', basePrice: 449, images: ['./Assets/Phones/Samsung/A_Series/A55_Full_view.webp'] },
      { model: 'Galaxy A34', basePrice: 399, images: ['./Assets/Phones/Samsung/A_Series/A55_Full_view.webp'] },
      { model: 'Galaxy A24', basePrice: 349, images: ['./Assets/Phones/Samsung/A_Series/A55_Full_view.webp'] },
      { model: 'Galaxy A14', basePrice: 299, images: ['./Assets/Phones/Samsung/A_Series/A55_Full_view.webp'] },
      { model: 'Galaxy A53', basePrice: 399, images: ['./Assets/Phones/Samsung/A_Series/A53_Full_view.jpg'] },
      { model: 'Galaxy A33', basePrice: 349, images: ['./Assets/Phones/Samsung/A_Series/A53_Full_view.jpg'] },
      { model: 'Galaxy A23', basePrice: 329, images: ['./Assets/Phones/Samsung/A_Series/A53_Full_view.jpg'] },
      { model: 'Galaxy A13', basePrice: 279, images: ['./Assets/Phones/Samsung/A_Series/A53_Full_view.jpg'] },
      { model: 'Galaxy A52', basePrice: 349, images: ['./Assets/Phones/Samsung/A_Series/A53_Full_view.jpg'] },
      { model: 'Galaxy A32', basePrice: 299, images: ['./Assets/Phones/Samsung/A_Series/A53_Full_view.jpg'] },
      { model: 'Galaxy A22', basePrice: 269, images: ['./Assets/Phones/Samsung/A_Series/A22_Full_view.jpg'] },
      { model: 'Galaxy A12', basePrice: 229, images: ['./Assets/Phones/Samsung/A_Series/A22_Full_view.jpg'] },

      // Galaxy M Series
      { model: 'Galaxy M55', basePrice: 429, images: ['./Assets/Phones/Samsung/M_Series/M55_Full_view.webp'] },
      { model: 'Galaxy M35', basePrice: 379, images: ['./Assets/Phones/Samsung/M_Series/M55_Full_view.webp'] },
      { model: 'Galaxy M15', basePrice: 299, images: ['./Assets/Phones/Samsung/M_Series/M55_Full_view.webp'] },
      { model: 'Galaxy M54', basePrice: 399, images: ['./Assets/Phones/Samsung/M_Series/M55_Full_view.webp'] },
      { model: 'Galaxy M34', basePrice: 349, images: ['./Assets/Phones/Samsung/M_Series/M55_Full_view.webp'] },
      { model: 'Galaxy M14', basePrice: 279, images: ['./Assets/Phones/Samsung/M_Series/M55_Full_view.webp'] },
      { model: 'Galaxy M53', basePrice: 369, images: ['./Assets/Phones/Samsung/M_Series/M55_Full_view.webp'] },
      { model: 'Galaxy M33', basePrice: 329, images: ['/Assets/Phones/Samsung/A_Series/A22_Full_view.jpg'] },
      { model: 'Galaxy M13', basePrice: 249, images: ['/Assets/Phones/Samsung/A_Series/A22_Full_view.jpg'] },
    ],
    Laptops: [
      {
        model: 'Galaxy Book4 Pro',
        basePrice: 1399,
        images: [
          'Assets/Laptops/Samsung/Book Series/Book_4.jpg',
          'Assets/Laptops/Samsung/Book Series/Book_4.jpg',
        ],
      },
      {
        model: 'Galaxy Book4 Ultra',
        basePrice: 1999,
        images: [
          'Assets/Laptops/Samsung/Book Series/Book_4.jpg',
        ],
      },
      {
        model: 'Galaxy Book4 360',
        basePrice: 1299,
        images: [
          'Assets/Laptops/Samsung/Book Series/Book_4.jpg',
          'Assets/Laptops/Samsung/Book Series/Book_4.jpg',
        ],
      },
    ],
    Tablets: [
      {
        model: 'Galaxy Tab S10 Ultra',
        basePrice: 1199,
        images: [
          'Assets/Tablets/Samsung/S10_Full_view.webp',
        ],
      },
      {
        model: 'Galaxy Tab S10+',
        basePrice: 999,
        images: [
          'Assets/Tablets/Samsung/S10_Full_view.webp',
          'Assets/Tablets/Samsung/S10_Full_view.webp',
        ],
      },
      {
        model: 'Galaxy Tab S10',
        basePrice: 799,
        images: [
          'Assets/Tablets/Samsung/S10_Full_view.webp',
          'Assets/Tablets/Samsung/S10_Full_view.webp',
        ],
      },
    ],
    Wearables: [
      {
        model: 'Galaxy Watch 7 Ultra',
        basePrice: 599,
        images: [
          'Assets/Watches/Samsung/S7.jpg',
          'Assets/Watches/Samsung/S7.jpg',
        ],
      },
      {
        model: 'Galaxy Watch 7',
        basePrice: 399,
        images: [
          'Assets/Watches/Samsung/S7.jpg',
          'Assets/Watches/Samsung/S7.jpg',
        ],
      },
      {
        model: 'Galaxy Buds 3 Pro',
        basePrice: 249,
        images: [
          'Assets/Wireless_Buds/Samsung/Buds_3.avif',
          'Assets/Wireless_Buds/Samsung/Buds_3.avif',
        ],
      },
      {
        model: 'Galaxy Buds 3',
        basePrice: 199,
        images: [
          'Assets/Wireless_Buds/Samsung/Buds_3.avif',
          'Assets/Wireless_Buds/Samsung/Buds_3.avif',
        ],
      },
    ],
  },
  UrbanWear: {
    'Men Fashion': [
      { model: 'Classic Denim Jacket', basePrice: 89, images: ['https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80'] },
      { model: 'Essential Hoodie', basePrice: 59, images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80'] },
      { model: 'Chino Pants', basePrice: 69, images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80'] },
    ],
    'Women Fashion': [
      { model: 'Flowy Summer Dress', basePrice: 79, images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80'] },
      { model: 'Linen Blazer', basePrice: 99, images: ['https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80'] },
      { model: 'Everyday Tote', basePrice: 49, images: ['https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80'] },
    ],
  },
  FreshMart: {
    Groceries: [
      // Vegetables
      {
        model: 'Fresh Tomatoes',
        basePrice: 4.99,
        images: ['https://images.unsplash.com/photo-1546095667-0c4c4e0e2a0e?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Organic Carrots',
        basePrice: 3.49,
        images: ['https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Red Onions',
        basePrice: 2.99,
        images: ['https://images.unsplash.com/photo-1618512496249-4e4b8b5b5b5b?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Potatoes',
        basePrice: 3.99,
        images: ['https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Fresh Broccoli',
        basePrice: 4.49,
        images: ['https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Bell Peppers',
        basePrice: 5.99,
        images: ['https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Fresh Spinach',
        basePrice: 3.99,
        images: ['https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Cucumbers',
        basePrice: 2.49,
        images: ['https://images.unsplash.com/photo-1604977049384-4c345f06fb46?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Fresh Lettuce',
        basePrice: 2.99,
        images: ['https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Cauliflower',
        basePrice: 4.99,
        images: ['https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80'],
      },
      // Fruits
      {
        model: 'Fresh Apples',
        basePrice: 5.99,
        images: ['https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Bananas',
        basePrice: 3.99,
        images: ['https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Oranges',
        basePrice: 4.99,
        images: ['https://images.unsplash.com/photo-1580052614034-c55d20bfee3b?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Fresh Strawberries',
        basePrice: 6.99,
        images: ['https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Grapes',
        basePrice: 7.99,
        images: ['https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Mangoes',
        basePrice: 8.99,
        images: ['https://images.unsplash.com/photo-1605027990121-cf7363916e44?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Pineapple',
        basePrice: 5.49,
        images: ['https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Watermelon',
        basePrice: 6.99,
        images: ['https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Avocados',
        basePrice: 7.49,
        images: ['https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Kiwi',
        basePrice: 5.99,
        images: ['https://images.unsplash.com/photo-1602771833720-5084c893ec41?auto=format&fit=crop&w=800&q=80'],
      },
      // Household Essentials - Detergents
      {
        model: 'Tide Laundry Detergent',
        basePrice: 12.99,
        images: ['https://images.unsplash.com/photo-1625772299830-4c4c8e0b4c8e?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Ariel Detergent Powder',
        basePrice: 11.99,
        images: ['https://images.unsplash.com/photo-1625772299830-4c4c8e0b4c8e?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Surf Excel Detergent',
        basePrice: 10.99,
        images: ['https://images.unsplash.com/photo-1625772299830-4c4c8e0b4c8e?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Persil Laundry Detergent',
        basePrice: 13.99,
        images: ['https://images.unsplash.com/photo-1625772299830-4c4c8e0b4c8e?auto=format&fit=crop&w=800&q=80'],
      },
      // Household Essentials - Soaps
      {
        model: 'Dove Soap Bar',
        basePrice: 4.99,
        images: ['https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Lux Soap',
        basePrice: 3.99,
        images: ['https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Lifebuoy Soap',
        basePrice: 2.99,
        images: ['https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Pears Soap',
        basePrice: 5.49,
        images: ['https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=800&q=80'],
      },
      // Household Essentials - Cleaning Supplies
      {
        model: 'Lysol Disinfectant Spray',
        basePrice: 8.99,
        images: ['https://images.unsplash.com/photo-1584483766114-3c9a0d5a5a5a?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Clorox Bleach',
        basePrice: 6.99,
        images: ['https://images.unsplash.com/photo-1584483766114-3c9a0d5a5a5a?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Dish Soap',
        basePrice: 3.49,
        images: ['https://images.unsplash.com/photo-1584483766114-3c9a0d5a5a5a?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Glass Cleaner',
        basePrice: 4.99,
        images: ['https://images.unsplash.com/photo-1584483766114-3c9a0d5a5a5a?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Floor Cleaner',
        basePrice: 7.99,
        images: ['https://images.unsplash.com/photo-1584483766114-3c9a0d5a5a5a?auto=format&fit=crop&w=800&q=80'],
      },
      // Other Grocery Essentials
      {
        model: 'Organic Veggie Basket',
        basePrice: 39,
        images: ['https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Breakfast Essentials Pack',
        basePrice: 29,
        images: ['https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Weekly Grocery Combo',
        basePrice: 59,
        images: ['https://images.unsplash.com/photo-1556910096-6f5e72db6803?auto=format&fit=crop&w=800&q=80'],
      },
      {
        model: 'Premium Fruit Box',
        basePrice: 45,
        images: ['https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=800&q=80'],
      },
    ],
  },
  Xiaomi: {
    Phones: [
      {
        model: 'Xiaomi 14',
        basePrice: 699,
        images: [
          'https://source.unsplash.com/featured/800x800/?xiaomi-14,smartphone&sig=201',
        ],
      },
      {
        model: 'Xiaomi 14 Pro',
        basePrice: 799,
        images: [
          'https://source.unsplash.com/featured/800x800/?xiaomi-14-pro,smartphone&sig=202',
        ],
      },
      {
        model: 'Redmi Note 13 Pro',
        basePrice: 399,
        images: [
          'https://source.unsplash.com/featured/800x800/?redmi-note-13-pro,smartphone&sig=203',
        ],
      },
    ],
  },
  Poco: {
    Phones: [
      {
        model: 'Poco F6',
        basePrice: 499,
        images: [
          'https://source.unsplash.com/featured/800x800/?poco-f6,smartphone&sig=211',
        ],
      },
      {
        model: 'Poco X6 Pro',
        basePrice: 449,
        images: [
          'https://source.unsplash.com/featured/800x800/?poco-x6-pro,smartphone&sig=212',
        ],
      },
    ],
  },
  OnePlus: {
    Phones: [
      {
        model: 'OnePlus 12',
        basePrice: 699,
        images: [
          'https://source.unsplash.com/featured/800x800/?oneplus-12,smartphone&sig=221',
        ],
      },
      {
        model: 'OnePlus 12R',
        basePrice: 549,
        images: [
          'https://source.unsplash.com/featured/800x800/?oneplus-12r,smartphone&sig=222',
        ],
      },
    ],
  },
  'Nothing Phones': {
    Phones: [
      {
        model: 'Nothing Phone 2a',
        basePrice: 449,
        images: [
          'https://source.unsplash.com/featured/800x800/?nothing-phone-2a,smartphone&sig=231',
        ],
      },
      {
        model: 'Nothing Phone 2',
        basePrice: 599,
        images: [
          'https://source.unsplash.com/featured/800x800/?nothing-phone-2,smartphone&sig=232',
        ],
      },
    ],
  },
  Vivo: {
    Phones: [
      {
        model: 'Vivo X100 Pro',
        basePrice: 799,
        images: [
          'https://source.unsplash.com/featured/800x800/?vivo-x100-pro,smartphone&sig=241',
        ],
      },
      {
        model: 'Vivo V30 Pro',
        basePrice: 549,
        images: [
          'https://source.unsplash.com/featured/800x800/?vivo-v30-pro,smartphone&sig=242',
        ],
      },
    ],
  },
  Oppo: {
    Phones: [
      {
        model: 'Oppo Find X7 Ultra',
        basePrice: 899,
        images: [
          'https://source.unsplash.com/featured/800x800/?oppo-find-x7-ultra,smartphone&sig=251',
        ],
      },
      {
        model: 'Oppo Reno 12 Pro',
        basePrice: 599,
        images: [
          'https://source.unsplash.com/featured/800x800/?oppo-reno-12-pro,smartphone&sig=252',
        ],
      },
    ],
  },
}

const categoriesSet = new Set()

const colorOptions = {
  Apple: ['Space Black', 'Silver', 'Natural Titanium', 'Blue'],
  Samsung: ['Phantom Black', 'Silver', 'Navy', 'Cream'],
  Default: ['Black', 'Silver', 'Blue', 'Gray'],
}

const storageOptions = {
  Phones: [128, 256, 512, 1024],
  Tablets: [128, 256, 512],
  Laptops: [512, 1024, 2048],
  Wearables: [32, 64],
  'Men Fashion': [],
  'Women Fashion': [],
  'Kids Fashion': [],
  Groceries: [],
  Appliances: [],
}

const memoryOptions = {
  Phones: [8, 12, 16],
  Tablets: [8, 12, 16],
  Laptops: [16, 24, 32],
  Wearables: [2, 4, 8],
  'Men Fashion': [],
  'Women Fashion': [],
  'Kids Fashion': [],
  Groceries: [],
  Appliances: [],
}

const baseImages = {
  Phones: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
  Tablets: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=800&q=80',
  Laptops: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
  Wearables: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
  Appliances: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
  Fashion: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
}

const applianceTypes = [
  'Smart TVs',
  'Refrigerators',
  'Washing Machines',
  'Air Conditioners',
  'Dishwashers',
  'Microwave Ovens',
  'OTG (Oven Toaster Grill)',
  'Water Heaters / Geysers',
  'Deep Freezers',
  'Clothes Dryers',
  'Kitchen Chimneys',
  'Built-in Ovens & Hobs',
  'Vacuum Cleaners',
  'Electric Irons',
  'Air Purifiers',
  'Room Heaters',
  'Fans (Ceiling, Table, Pedestal)',
  'Humidifiers / Dehumidifiers',
  'Mixer Grinders',
  'Juicers',
  'Coffee Makers',
  'Electric Kettles',
  'Rice Cookers',
  'Induction Cooktops',
  'Toasters & Sandwich Makers',
  'Food Processors',
  'Blenders',
  'Trimmers',
  'Shavers',
  'Hair Dryers',
  'Hair Straighteners & Curlers',
  'Electric Toothbrushes',
]

const applianceBrands = ['LG', 'Samsung', 'Sony', 'Panasonic', 'Bosch', 'Whirlpool', 'Philips', 'Dyson', 'Haier', 'IFB', 'Voltas']

const fashionTemplates = {
  'Men Fashion': ['T-Shirts', 'Shirts', 'Pants', 'Trousers', 'Shoes'],
  'Women Fashion': ['T-Shirts', 'Shirts', 'Pants','Tops', 'Bottoms', 'Kurti', 'Shoes'],
  'Kids Fashion': ['T-Shirts', 'Shirts', 'Pants' , 'Shoes'],
}

const fashionBrands = {
  'Men Fashion': ['Nike', 'Adidas', 'Puma', 'Uniqlo', 'H&M', 'Levi\'s', 'Zara', 'Under Armour'],
  'Women Fashion': ['H&M', 'Zara', 'Mango', 'Uniqlo', 'Adidas', 'Nike', 'Puma'],
  'Kids Fashion': ['Carter\'s', 'Gap', 'H&M', 'Zara', 'Nike', 'Adidas'],
}

export const paymentQR = {
  upiURI:
    'upi://pay?pa=yourstore@upi&pn=Your%20Store&cu=INR&am=0&tn=Order%20Payment',
  imageUrl:
    'https://api.qrserver.com/v1/create-qr-code/?size=320x320&data=upi%3A%2F%2Fpay%3Fpa%3Dyourstore%40upi%26pn%3DYour%2520Store%26cu%3DINR%26am%3D0%26tn%3DOrder%2520Payment',
}

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

function buildBaseFromTemplates() {
  const results = []
  Object.entries(brandTemplates).forEach(([brand, catalog]) => {
    Object.entries(catalog).forEach(([category, items]) => {
      categoriesSet.add(category)
      items.forEach((item, idx) => {
        const id = `${brand[0].toLowerCase()}-${slugify(item.model)}-${idx + 1}`
        const price = category === 'Groceries' 
          ? item.basePrice 
          : item.basePrice + (idx % 3) * 25
        const rating = 4 + (idx % 10) * 0.05
        
        // Determine type for groceries
        let productType = category
        if (category === 'Groceries' && item.type) {
          productType = item.type
        } else if (category === 'Groceries') {
          // Auto-detect type from product name
          const modelLower = item.model.toLowerCase()
          if (modelLower.includes('tomato') || modelLower.includes('carrot') || modelLower.includes('onion') || 
              modelLower.includes('potato') || modelLower.includes('broccoli') || modelLower.includes('pepper') ||
              modelLower.includes('spinach') || modelLower.includes('cucumber') || modelLower.includes('lettuce') ||
              modelLower.includes('cauliflower') || modelLower.includes('veggie') || modelLower.includes('vegetable')) {
            productType = 'Vegetables'
          } else if (modelLower.includes('apple') || modelLower.includes('banana') || modelLower.includes('orange') ||
                     modelLower.includes('strawberry') || modelLower.includes('grape') || modelLower.includes('mango') ||
                     modelLower.includes('pineapple') || modelLower.includes('watermelon') || modelLower.includes('avocado') ||
                     modelLower.includes('kiwi') || modelLower.includes('fruit')) {
            productType = 'Fruits'
          } else if (modelLower.includes('detergent') || modelLower.includes('soap') || modelLower.includes('cleaner') ||
                     modelLower.includes('bleach') || modelLower.includes('disinfectant') || modelLower.includes('dish')) {
            productType = 'Household Essentials'
          } else {
            productType = 'Other Groceries'
          }
        }
        
        const description = category === 'Groceries' 
          ? `${item.model} - Fresh and high-quality ${productType.toLowerCase()} for your daily needs.`
          : `${brand} ${item.model} in the ${category.toLowerCase()} lineup with premium build, vivid display, long battery life, and smooth performance.`
        
        results.push({
          id,
          name: category === 'Groceries' ? item.model : `${brand} ${item.model}`,
          brand,
          price: Number(price.toFixed(2)),
          rating: Number(Math.min(4.9, rating).toFixed(1)),
          category,
          type: productType,
          images: item.images,
          description,
          featured: results.length < 24,
          colors: colorOptions[brand] ?? colorOptions.Default,
          storageGB: storageOptions[category] ?? [128, 256, 512],
          memoryGB: memoryOptions[category] ?? [],
        })
      })
    })
  })
  return results
}

function buildAppliances(targetPerType = 40) {
  const results = []
  applianceTypes.forEach((type, idxType) => {
    categoriesSet.add('Appliances')
    for (let i = 0; i < targetPerType; i += 1) {
      const brand = applianceBrands[(i + idxType) % applianceBrands.length]
      const model = `${brand} ${type} ${i + 1}`
      const id = `a-${slugify(type)}-${i + 1}`
      const price = 120 + (i % 15) * 35 + idxType * 5
      const rating = 3.7 + ((i + idxType) % 12) * 0.1
      const imageSig = i + idxType * targetPerType + 1
      const applianceQuery = `${slugify(type)}-appliance`
      results.push({
        id,
        name: model,
        brand,
        category: 'Appliances',
        type,
        price: Number(price.toFixed(2)),
        rating: Number(Math.min(4.9, rating).toFixed(1)),
        images: [
          `https://source.unsplash.com/featured/800x800/?${applianceQuery}&sig=${imageSig}`,
        ],
        description: `${type} by ${brand} with dependable performance for everyday use.`,
        featured: false,
      })
    }
  })
  return results
}

function buildFashion(targetPerType = 40) {
  const results = []
  Object.entries(fashionTemplates).forEach(([category, types]) => {
    categoriesSet.add(category)
    const brands = fashionBrands[category] || ['Generic']
    types.forEach((type, idxType) => {
      for (let i = 0; i < targetPerType; i += 1) {
        const brand = brands[(i + idxType) % brands.length]
        const model = `${brand} ${type} ${i + 1}`
        const id = `${category[0].toLowerCase()}-${slugify(type)}-${i + 1}-${idxType}`
        const priceBase = category === 'Men Fashion' ? 25 : category === 'Women Fashion' ? 29 : 19
        const price = priceBase + (i % 12) * 3 + idxType * 2
        const rating = 3.8 + ((i + idxType) % 10) * 0.1
        const imageSig = i + idxType * targetPerType + 1
        const fashionQuery = `${slugify(type)}-${slugify(category)}`
        results.push({
          id,
          name: model,
          brand,
          category,
          type,
          price: Number(price.toFixed(2)),
          rating: Number(Math.min(4.9, rating).toFixed(1)),
          images: [
            `https://source.unsplash.com/featured/800x800/?${fashionQuery}&sig=${imageSig}`,
          ],
          description: `${type} from ${brand} with comfortable fit and everyday style.`,
          featured: false,
        })
      }
    })
  })
  return results
}

// Build full catalog
const baseElectronics = buildBaseFromTemplates() // keeps existing phones/tablets/laptops/wearables with their images
const applianceProducts = buildAppliances(40) // 40 per appliance subtype
const fashionProducts = buildFashion(40) // 40 per fashion subtype for Men/Women/Kids

export const products = [...baseElectronics, ...applianceProducts, ...fashionProducts]
export const categories = Array.from(categoriesSet)
