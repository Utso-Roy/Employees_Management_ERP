// src/services/profileUploadService.js
// Registration still uses the existing image provider.
// বাংলা: সাইন আপের ছবি এই ফাইল দিয়ে আপলোড হয়।
const uploadKey = import.meta.env.VITE_IMGBB_API_KEY || "a2bba992df1aac5264ec036018c2438b";

export async function uploadProfileImage(image) {
  const imageData = new FormData();
  imageData.append("image", image);
  const url = new URL("https://api.imgbb.com/1/upload");
  url.searchParams.set("key", uploadKey);
  const response = await fetch(url, { method: "POST", body: imageData });
  const body = await response.json();
  if (!response.ok || !body.success || !body.data?.url) throw new Error("Image upload failed!");
  return body.data.url;
}
