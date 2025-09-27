document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("hello-btn");

  button.addEventListener("click", () => {
    
    button.disabled = true;

    alert("Hello from Najahak!");

    const data = {
      user: "Zeinab",
      message: "Hello from Najahak.IO!",
      timestamp: new Date().toISOString()
    };
    console.log(JSON.stringify(data, null, 2));

    setTimeout(() => {
      button.disabled = false;
    }, 1000);
  });
});
