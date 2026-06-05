const axios = require("axios");

const PAGE_ID = process.env.PAGE_ID;
const PAGE_ACCESS_TOKEN = process.env.PAGE_ACCESS_TOKEN;

async function getRandomProduct() {
  const res = await axios.get("https://www.aurastudiopk.com/api/products");
  const products = res.data.products;
  const random = Math.floor(Math.random() * products.length);
  return products[random];
}

async function postToFacebook(product) {
  const caption = `
✨ ${product.name}

💰 Price: Rs. ${product.price}

🛍 Shop Now:
https://www.aurastudiopk.com/product-detail.html?id=${product._id}

#AuraStudio #PakistaniFashion
`;

  await axios.post(
    `https://graph.facebook.com/${PAGE_ID}/feed`,
    {
      message: caption,
      link: `https://www.aurastudiopk.com/product-detail.html?id=${product._id}`,
      access_token: PAGE_ACCESS_TOKEN,
    }
  );

  console.log("✅ Posted:", product.name);
}

async function run() {
  const product = await getRandomProduct();
  await postToFacebook(product);
}

run();
