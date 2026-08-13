function product(id) {
    fetch(`https://dummyjson.com/products/${id}`)
        .then(response => response.json())
        .then(data => {

            console.log(data);

            document.getElementById("product").innerHTML = `
                <img src="${data.thumbnail}" width="250">

                <h1>${data.title}</h1>

                <h2>₹${data.price}</h2>

                <p><b>Category:</b> ${data.category}</p>

                <p><b>Brand:</b> ${data.brand || "Not Available"}</p>

                <p><b>Description:</b> ${data.description}</p>

                <p><b>Rating:</b> ⭐ ${data.rating}</p>
            `;
        })
        .catch(error => {
            console.log("Error:", error);
        });
}