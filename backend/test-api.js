const endpoints = [
  "http://localhost:5000/",
  "http://localhost:5000/api/movies/search?q=batman",
  "http://localhost:5000/api/movies/recommend?title=Toy%20Story",
  "http://localhost:5000/api/movies/popular?limit=5",
];

async function testApis() {
  for (const url of endpoints) {
    try {
      const res = await fetch(url);
      const data = await res.json().catch(() => "Non-JSON response");

      console.log(`✅ PASS: ${url}`);
      console.log("Status:", res.status);
      console.log("Response:", data);
      console.log("-----------------------------------");
    } catch (error) {
      console.log(`❌ FAIL: ${url}`);
      console.log(error.message);
      console.log("-----------------------------------");
    }
    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: "testuser2",
          email: "test2@test.com",
          password: "123456",
        }),
      });

      const data = await res.json();
      console.log("✅ Register Test Passed", data);
    } catch (error) {
      console.log("❌ Register Test Failed", error.message);
    }
  }
}

testApis();
