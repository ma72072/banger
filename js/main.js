document.addEventListener('DOMContentLoaded', () => {
    // 🧾 Sample Recipe Data (You can later fetch from database)
    const recipes = [
        {
            title: "Paneer Butter Masala",
            cuisine: "Indian",
            ingredients: "Paneer, Tomato, Cream, Butter, Spices",
            description: "A creamy North Indian curry made with paneer and tomato gravy.",
            image: "https://www.vegrecipesofindia.com/wp-content/uploads/2020/01/paneer-butter-masala-5.jpg"
            
        },
        {
            title: "Chicken Biryani",
            cuisine: "Indian",
            ingredients: "Basmati Rice, Chicken, Saffron, Spices, Yogurt",
            description: "Fragrant basmati rice layered with spicy chicken curry, slow-cooked for perfect flavor.",
            image: "https://authenticroyal.com/wp-content/uploads/2024/10/royal-rice-may-220461.jpg"
        },
        {
            title: "Masala Dosa",
            cuisine: "Indian",
            ingredients: "Rice, Urad Dal, Potato, Onion, Curry Leaves",
            description: "Crispy rice crepe filled with spicy potato masala, served with coconut chutney and sambar.",
            image: "https://www.cookwithmanali.com/wp-content/uploads/2020/05/Masala-Dosa-500x500.jpg"
        },
        {
        title: "Chole Bhature",
        cuisine: "Indian",
        description: "Spicy chickpeas served with fluffy fried bread.",
        image: "https://i.ytimg.com/vi/Hw6Fb2bbVeg/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCnqGRaIA_DWMPg_UJ4_QbhiK7DEA"
    },
    
    {
        title: "Dal Makhani",
        cuisine: "Indian",
        description: "Creamy lentil curry made with butter and spices.",
        image: "https://sinfullyspicy.com/wp-content/uploads/2015/03/1200-by-1200-images-1.jpg"
    },
    {
        title: "Pani Puri",
        cuisine: "Indian",
        description: "Crispy puris filled with tangy water and potato stuffing.",
        image: "https://www.awesomecuisine.com/wp-content/uploads/2007/11/Pani-Puri.jpg"
    },
        {
            title: "Spaghetti Carbonara",
            cuisine: "Italian",
            ingredients: "Spaghetti, Eggs, Cheese, Pepper, Bacon",
            description: "Classic Italian pasta with a creamy, cheesy egg-based sauce.",
            image: "https://www.marthastewart.com/thmb/S9xVtnWSHldvxPHKOxEq0bALG-k=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/MSL-338686-spaghetti-carbonara-hero-3x2-69999-560b45d1dd9f4741b717176eff024839.jpeg"
        },
         {
            title: "Margherita Pizza",
            cuisine: "Italian",
            ingredients: "Pizza Dough, Tomato, Mozzarella, Basil, Olive Oil",
            description: "Classic Italian pizza topped with fresh mozzarella, tomato sauce, and basil leaves.",
            image: "https://au.ooni.com/cdn/shop/articles/20220211142645-margherita-9920.jpg?crop=center&height=800&v=1737368217&width=800"
        },
        {
        title: "Risotto",
        cuisine: "Italian",
        description: "Creamy rice cooked slowly in broth with mushrooms.",
        image: "https://images.kitchenstories.io/wagtailOriginalImages/R1790_final_photo_1.jpg"
    },
    {
        title: "Bruschetta",
        cuisine: "Italian",
        description: "Toasted bread topped with garlic, tomatoes, and olive oil.",
        image: "https://feelgoodfoodie.net/wp-content/uploads/2025/07/Tomato-Basil-Bruschetta-08.jpg"
    },

        {
            title: "Lasagna",
            cuisine: "Italian",
            ingredients: "Pasta Sheets, Meat Sauce, Cheese, Tomato, Herbs",
            description: "Layered Italian dish with pasta, cheese, tomato sauce, and creamy béchamel — baked to perfection.",
            image: "https://insanelygoodrecipes.com/wp-content/uploads/2020/03/Lasagna.png"
        },
        {
            title: "Vegetable Fried Rice",
            cuisine: "Chinese",
            ingredients: "Rice, Carrots, Peas, Soy Sauce, Spring Onion",
            description: "Quick stir-fried rice with vegetables and soy sauce.",
            image: "https://images.getrecipekit.com/20220904015448-veg-20fried-20rice.png?aspect_ratio=16:9&quality=90&"
        },
        {
            title: "Chilli Chicken",
            cuisine: "Chinese",
            ingredients: "Chicken, Soy Sauce, Onion, Bell Peppers, Cornflour",
            description: "Crispy fried chicken tossed with spicy chilli sauce and sautéed vegetables.",
            image: "https://lh4.googleusercontent.com/proxy/vNFaqLhVVHSHO3_O_Hd5-V1BrnyVZcL0ngHAMmI05dHkcs-KHt0KtBmnYbv5IYJffyKlrL7gDib3h-0ktTTk7hr20kONvsQzX-UwOQE"
        },
        {
            title: "Hakka Noodles",
            cuisine: "Chinese",
            ingredients: "Noodles, Cabbage, Carrot, Bell Pepper, Soy Sauce",
            description: "Quick stir-fried noodles with crunchy vegetables, soy, and garlic — street style favorite.",
            image: "https://www.cubesnjuliennes.com/wp-content/uploads/2020/06/Spicy-Chicken-Hakka-Noodles-Recipe-500x500.jpg"
        },
        {
        title: "Chow Mein",
        cuisine: "Chinese",
        description: "Stir-fried noodles with vegetables and sauces.",
        image: "https://images.getrecipekit.com/20221130023757-untitled-design-12-3.png?aspect_ratio=16:9&quality=90&"
    },
    {
        title: "Manchurian",
        cuisine: "Chinese",
        description: "Fried vegetable or chicken balls in spicy sauce.",
        image: "https://storage.googleapis.com/cscom-2019.appspot.com/uploads/2018/08/Cabbage-Manchurian.jpg"
    },
    {
        title: "Spring Rolls",
        cuisine: "Chinese",
        description: "Crispy rolls stuffed with vegetables and fried.",
        image: "https://herbsandflour.com/wp-content/uploads/2023/10/Crispy-Vegetable-Spring-Rolls-Recipe.jpg"
    },
    {
        title: "Kung Pao Chicken",
        cuisine: "Chinese",
        description: "Spicy chicken dish with peanuts and vegetables.",
        image: "https://www.thetravelpalate.com/wp-content/uploads/2024/01/panda-express-kung-pao-chicken-recipe-14.jpg"
    },

{
            title: "Guacamole Dip",
            cuisine: "Mexican",
            ingredients: "Avocado, Onion, Tomato, Lime, Cilantro, Jalapeño",
            description: "Creamy avocado-based dip mixed with lime juice and veggies — perfect with nachos.",
            image: "https://www.southernliving.com/thmb/HycZ5h7Y-YYlfpS3D1-hcg3sxrs=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Guacamole_088-2000-72b5015b612547cdbf1f5a24812f8561.jpg"
        },
        {
            title: "Quesadilla",
            cuisine: "Mexican",
            ingredients: "Tortilla, Cheese, Chicken, Onion, Pepper",
            description: "Toasted tortillas stuffed with melted cheese, meat, and vegetables — crispy and cheesy.",
            image: "https://cdn.apartmenttherapy.info/image/upload/f_jpg,q_auto:eco,c_fill,g_auto,w_1500,ar_16:9/k%2FPhoto%2FRecipes%2F2025-02-quesadilla%2Fquesadilla-449"
        },
    
        {
            title: "Tacos al Pastor",
            cuisine: "Mexican",
            ingredients: "Tortilla, Pork, Pineapple, Onion, Cilantro",
            description: "Mexican street tacos filled with marinated pork and pineapple.",
            image: "https://images.getrecipekit.com/20240719202231-srf-20pork-20collar-20tacos-20al-20pastor-2-35836-20-1.jpg?aspect_ratio=1:1&quality=90&"
        },
        {
        title: "Tacos",
        cuisine: "Mexican",
        description: "Crispy or soft tortillas filled with meat, beans, and cheese.",
        image: "https://danosseasoning.com/wp-content/uploads/2022/03/Beef-Tacos-1024x767.jpg"
    },
    {
        title: "Burrito",
        cuisine: "Mexican",
        description: "Tortilla rolled with rice, beans, vegetables, and sauce.",
        image: "https://cdn.britannica.com/13/234013-050-73781543/rice-and-chorizo-burrito.jpg"
    },
    {
        title: "Nachos",
        cuisine: "Mexican",
        description: "Tortilla chips topped with cheese, salsa, and jalapenos.",
        image: "https://freshchoice.imgix.net/assets/recipes/iStock-1149018215.jpg"
    },
    
    {
        title: "Enchiladas",
        cuisine: "Mexican",
        description: "Rolled tortillas baked with spicy sauce and cheese.",
        image: "https://tastesbetterfromscratch.com/wp-content/uploads/2019/02/Chicken-and-Rice-Enchiladas.jpg"
    }
    ];

    const recipesGrid = document.getElementById('recipesGrid');
    const searchInput = document.getElementById('searchInput');
    const cuisineFilter = document.getElementById('cuisineFilter');
    const ingredientFilter = document.getElementById('ingredientFilter');
    const searchBtn = document.getElementById('searchBtn');
    const themeToggle = document.getElementById('themeToggle');

    // 🔹 Function to Render Recipes
    function renderRecipes(recipeList) {
        recipesGrid.innerHTML = ''; // clear old cards
        if (recipeList.length === 0) {
            recipesGrid.innerHTML = "<p style='text-align:center; font-size:1.2rem;'>No recipes found.</p>";
            return;
        }

        recipeList.forEach(recipe => {
            const card = document.createElement('div');
            card.classList.add('recipe-card');
            card.innerHTML = `
                <img src="${recipe.image}" alt="${recipe.title}">
                <h3>${recipe.title}</h3>
                <p><strong>Cuisine:</strong> ${recipe.cuisine}</p>
                <p>${recipe.description}</p>
                <p><strong>Ingredients:</strong> ${recipe.ingredients}</p>
                <button class="view-btn">View Recipe</button>
            `;
            recipesGrid.appendChild(card);
        });
    }

    // 🔍 Search and Filter Function
    function searchRecipes() {
        const searchTerm = searchInput.value.toLowerCase();
        const cuisine = cuisineFilter.value;
        const ingredient = ingredientFilter.value.toLowerCase();

        const filtered = recipes.filter(recipe =>
            (recipe.title.toLowerCase().includes(searchTerm) ||
             recipe.description.toLowerCase().includes(searchTerm)) &&
            (cuisine === '' || recipe.cuisine === cuisine) &&
            (ingredient === '' || recipe.ingredients.toLowerCase().includes(ingredient))
        );

        renderRecipes(filtered);
    }

    // 🔘 Event Listeners
    searchBtn.addEventListener('click', searchRecipes);
    searchInput.addEventListener('keyup', searchRecipes);
    cuisineFilter.addEventListener('change', searchRecipes);
    ingredientFilter.addEventListener('keyup', searchRecipes);

    // 🌓 Theme Toggle
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        themeToggle.textContent = document.body.classList.contains('dark-theme') ? '☀️' : '🌙';
    });

    // Render all recipes initially
    renderRecipes(recipes);
});
