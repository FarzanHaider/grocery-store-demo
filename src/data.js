export const categories = [
  { name: "Fruits", path: "/fruits", image: "/images/fruits.jpeg" },
  { name: "Vegetables", path: "/vegetables", image: "/images/vegetables.jpeg" },
  { name: "Meat", path: "/meat", image: "/images/beef.jpeg" },
];

export const subcategories = {
  meat: [
    { name: "Chicken", path: "/meat/chicken", image: "https://journal.swaledale.co.uk/wp-content/uploads/2024/02/Chicken-Whole.jpg" },
    { name: "Mutton", path: "/meat/mutton", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoFLIqTaYuQSY2qABChAC6N6OGjyliCFXOwg&s" },
    { name: "Beef", path: "/meat/beef", image: "https://davesmeatservice.com/cdn/shop/products/topSirloin_300x300.jpg?v=1464392329" },
  ],
  fruits: [
    { name: "Apple", path: "/fruits/apple", image: "https://hips.hearstapps.com/hmg-prod/images/apples-at-farmers-market-royalty-free-image-1627321463.jpg?crop=1xw:0.94466xh;center,top&resize=1200:*" },
    { name: "Mango", path: "/fruits/mango", image: "https://images.contentstack.io/v3/assets/bltcedd8dbd5891265b/bltef04688b41ba62c9/681b831ab7c4fcd2fa69b231/guide-to-mangoes-pile-of-ripe-mangoes.jpeg?q=70&width=3840&auto=webp" },
    { name: "Orange", path: "/fruits/orange", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaY8yZ1yHyDeKUCIM7hIQMDG29XCmh9DTLTA&s" },
  ],
  vegetables: [
    { name: "Potato", path: "/vegetables/potato", image: "https://www.simplotfoods.com/_next/image?url=https%3A%2F%2Fimages.ctfassets.net%2F0dkgxhks0leg%2FRKiZ605RAV8kjDQnxFCWP%2Fb03b8729817c90b29b88d536bfd37ac5%2F9-Unusual-Uses-For-Potatoes.jpg%3Ffm%3Dwebp&w=1920&q=75" },
    { name: "Tomato", path: "/vegetables/tomato", image: "https://www.uvm.edu/d10-files/styles/default_1920/public/uvm-extension-cultivating-healthy-communities/tomatoes2-e.jpg?itok=menz7Vv-" },
    { name: "Mint", path: "/vegetables/mint", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXYu19eyXhqrnVkAxrOYBfdBuvUqegkkkdhw&s" },
  ],
};

export const products = {
  chicken: [
    { id: 1, name: "Chicken Wings", price: 500, description: "Fresh and tender chicken wings per kg", image: "https://pictures.grocerapps.com/original/grocerapp-chicken-wings-without-skin-5e6d2d8aa9e57.jpeg" },
    { id: 2, name: "Chicken Breast", price: 600, description: "Lean boneless chicken breast per kg", image: "https://5.imimg.com/data5/ANDROID/Default/2023/6/316587507/AI/OY/JI/51308721/product-jpeg-500x500.jpg" },
  ],
  mutton: [
    { id: 3, name: "Mutton Curry Cut", price: 900, description: "Fresh mutton curry cut with bones per kg", image: "https://cti.farziengineer.co/products/Mutton_Curry_Cut_1-6885a87298f6.png?auto=format&sharp=20&ixlib=react-9.3.0" },
    { id: 4, name: "Mutton Boneless", price: 1200, description: "Premium boneless mutton per kg", image: "https://freshchoicefarms.in/wp-content/uploads/2021/08/Mutton-Boneless-Pieces-1.jpg" },
  ],
  beef: [
    { id: 5, name: "Beef Mince", price: 700, description: "Fresh minced beef per kg", image: "https://glennlewinbutchers.co.uk/cdn/shop/products/minced-beef.jpg?v=1490383967" },
    { id: 6, name: "Beef Steak", price: 950, description: "Premium beef steak cut per kg", image: "https://embed.widencdn.net/img/beef/ng96sbyljl/800x600px/Ribeye%20Steak_Lip-on.psd?keep=c&u=7fueml" },
  ],

  apple: [
    { id: 7, name: "Fresh Apple", price: 200, description: "Red juicy apples per kg", image: "https://springs.com.pk/cdn/shop/products/apple_1.jpg?v=1747862326" },
  ],
  mango: [
    { id: 8, name: "Fresh Mango", price: 300, description: "Sweet ripe mangoes per kg", image: "https://images.immediate.co.uk/production/volatile/sites/30/2018/08/mango-fee0d79-e1648560084294.jpg" },
  ],
  orange: [
    { id: 9, name: "Fresh Orange", price: 250, description: "Citrus oranges full of Vitamin C per kg", image: "https://glycemic-index.net/images/rpaE64Cepa.webp" },
  ],

  potato: [
    { id: 10, name: "Fresh Potato", price: 100, description: "Organic potatoes per kg", image: "https://www.forksoverknives.com/uploads/2025/03/new-potatoes-featured-image.jpg?format=auto&optimize=high&width=1440" },
  ],
  tomato: [
    { id: 11, name: "Fresh Tomato", price: 150, description: "Organic ripe tomatoes per kg", image: "https://static.vecteezy.com/system/resources/previews/039/620/758/non_2x/ai-generated-half-tomato-isolated-on-white-background-with-clipping-path-photo.jpg" },
  ],
  mint: [
    { id: 12, name: "Fresh Mint", price: 50, description: "Organic mint leaves per bunch", image: "https://loadx.pk/freshin.pk/public/storage/product_uploads/ksQgKntabNESyhl0C6puUGoovF50WSBZVQypy9Ex.png" },
  ],
};
