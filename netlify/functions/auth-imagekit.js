const crypto = require("crypto");

exports.handler = async function () {
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;

  if (!privateKey) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Falta IMAGEKIT_PRIVATE_KEY en Netlify" }),
    };
  }

  const token = crypto.randomUUID();
  const expire = Math.floor(Date.now() / 1000) + 2400;
  const signature = crypto
    .createHmac("sha1", privateKey)
    .update(token + expire)
    .digest("hex");

  return {
    statusCode: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ token, expire, signature }),
  };
};
