const productContainer = document.querySelector(".products");
const stats = document.querySelector(".stats");
const errorDiv = document.querySelector(".error");
const finalDiv = document.querySelector(".final");

fetch("https://fakestoreapi.com/products")

    .then((response) => {
        return response.json();
    })

    .then((products) => {

        stats.textContent = `Total Products: ${products.length}`;

        products.forEach((product) => {

            // card
            const card = document.createElement("div");
            card.setAttribute("class", "card");

            // image
            const image = document.createElement("img");
            image.setAttribute("src", product.image);



            // product tag
            const tag = document.createElement("span");
            tag.setAttribute("class", "tag");

            if (product.price > 100) {
                tag.textContent = "Expensive Product";
                tag.classList.add("expensive");
            } else {
                tag.textContent = "Budget Product";
                tag.classList.add("budget");
            }


            // title
            const title = document.createElement("h3");

            if (product.title.length > 30) {
                title.textContent = product.title.slice(0, 30) + "...";
            } else {
                title.textContent = product.title;
            }

            // price
            const price = document.createElement("p");
            price.textContent = `Price: $${product.price}`;

            // category
            const category = document.createElement("p");
            category.textContent = `Category: ${product.category}`;

            // description
            const description = document.createElement("p");

            if (product.description.length > 50) {
                description.textContent =
                    product.description.slice(0, 50) + "...";
            } else {
                description.textContent = product.description;
            }

           
            // button container
            const btnContainer = document.createElement("div");

            btnContainer.setAttribute( "class", "btn-container" );

            // Show Price Button
            const priceBtn = document.createElement("button");
                

            priceBtn.textContent = "Show Price";
             priceBtn.classList.add("price-btn");

            priceBtn.addEventListener("click", () => {
                alert(product.price);
            });

            // Show Category Button
            const categoryBtn = document.createElement("button");

            categoryBtn.textContent = "Show Category";
            categoryBtn.classList.add("category-btn");

            categoryBtn.addEventListener("click", () => {
                alert(product.category);
            });

            // View Details Button
            const detailsBtn = document.createElement("button");

            detailsBtn.textContent = "View Details";
            detailsBtn.classList.add("details-btn");


            detailsBtn.addEventListener("click", () => {

                alert(`Title: ${product.title}
Price: $${product.price}
Category: ${product.category}`
                );

            });

            // append buttons
            btnContainer.append(
                priceBtn,
                categoryBtn,
                detailsBtn
            );

            // append card elements
            card.append(
                image,
                tag,
                title,
                price,
                category,
                description,
                btnContainer
            );

            productContainer.append(card);

        });

    })

    .catch((error) => {

        errorDiv.textContent = "Something Went Wrong";

        errorDiv.style.backgroundColor = "red";
        errorDiv.style.color = "white";
        errorDiv.style.textAlign = "center";
        errorDiv.style.padding = "15px";

        console.log(error);

    })

    .finally(() => {

        finalDiv.textContent = "API Request Completed Successfully";

        finalDiv.style.margin="20px"

    });
