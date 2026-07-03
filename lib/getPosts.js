const API_URL = "https://6a4542b2aab3faec3f69b6a2.mockapi.io/post";

export async function getPosts() {
  const res = await fetch(API_URL, {
    cache: "no-store",
  });

  if (!res.ok) {
    const errorText = await res.text();
    console.error("getPosts failed:", res.status, errorText);
    throw new Error("Failed to fetch posts");
  }

  return res.json();
}

export async function getPost(id) {
  if (!id) {
    throw new Error("getPost error: id is missing");
  }

  const url = `${API_URL}/${id}`;
  console.log("Fetching:", url);

  const res = await fetch(url, {
    cache: "no-store",
  });

  if (!res.ok) {
    const errorText = await res.text();
    console.error("getPost failed:", res.status, errorText);
    throw new Error("Failed to fetch post");
  }

  return res.json();
}