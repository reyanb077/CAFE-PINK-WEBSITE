/* ==========================================================================
   Cafe Pink — Full Menu Catalog & Vanilla JS Filter/Search
   ========================================================================== */

(function () {
  "use strict";

  const root = document.getElementById("menu-catalog-root");
  if (!root) return;

  const MENU_SECTIONS = [
    {
      id: "bakery",
      title: "In-House Bakery & Desserts",
      subtitle: "Baked fresh daily in Hauz Khas Village",
      items: [
        {
          name: "Sizzling Dark Chocolate Brownie",
          price: "₹395",
          desc: "Warm fudge brownie on a hot skillet crowned with vanilla bean ice cream, roasted cashews, and molten chocolate drizzle.",
          meta: "Veg · House Signature"
        },
        {
          name: "Raspberry & Rose Macaron Trio",
          price: "₹320",
          desc: "Crisp almond shells filled with velvety raspberry-rose ganache crafted in our patisserie.",
          meta: "Eggless Option · In-House Patisserie"
        },
        {
          name: "Nutella Hazelnut Cheesecake",
          price: "₹385",
          desc: "Velvety house-baked cheesecake layered with roasted hazelnut praline and rich Nutella glaze.",
          meta: "Veg · House Favorite"
        },
        {
          name: "Artisan French Butter Croissant",
          price: "₹240",
          desc: "Flaky laminated pastry served warm with berry compote and whipped cultured butter.",
          meta: "Veg · Bakery Favorite"
        }
      ]
    },
    {
      id: "coffee",
      title: "Specialty Coffee & Floral Coolers",
      subtitle: "100% non-alcoholic café bar",
      items: [
        {
          name: "Blush Berry Fizz",
          price: "₹325",
          desc: "Chilled berry botanical infusion shaken frothy and garnished with skewered wild blueberries.",
          meta: "Signature Cooler · Sober Bar"
        },
        {
          name: "Blueberry Rosemary Sparkler",
          price: "₹315",
          desc: "Fresh muddled blueberries, pomegranate pearls, lemon, and garden rosemary topped with sparkling tonic.",
          meta: "Refreshing · Lakeside Favorite"
        },
        {
          name: "Cafe Pink Iced Rose Latte",
          price: "₹340",
          desc: "Double espresso layered over chilled milk, organic Damascus rose reduction, and dried rose petals.",
          meta: "Specialty Coffee · Iced or Hot"
        },
        {
          name: "Pink Strawberry Cheesecake Shake",
          price: "₹360",
          desc: "Thick hand-spun berry shake crowned with whipped cream and crushed graham crumble.",
          meta: "Sweet Treat"
        }
      ]
    },
    {
      id: "italian",
      title: "Shareables, Pizzas & Pastas",
      subtitle: "Hand-stretched dough & slow-simmered sauces",
      items: [
        {
          name: "Pink Hummus Mezze Tower",
          price: "₹645",
          desc: "Six-tier wooden platter with beetroot pink hummus, herb labneh, harissa dips, pita crisps, grilled paneer, and spiced wedges.",
          meta: "Veg · Crowd Favorite"
        },
        {
          name: "Mix-Sauce Penne & Garlic Toast",
          price: "₹545",
          desc: "Al dente penne tossed in creamy tomato-basil blush sauce, aged parmesan, and crisp grilled herb garlic bread.",
          meta: "Veg · Italian Kitchen"
        },
        {
          name: "Spaghetti Aglio E Olio",
          price: "₹525",
          desc: "Classic olive oil emulsion with slow-toasted garlic chips, chili flakes, parsley, and shaved parmesan.",
          meta: "Veg · Italian Classic"
        },
        {
          name: "Classic Margherita Wood-Fired Pizza",
          price: "₹595",
          desc: "Blistered 48-hour fermented crust with crushed tomatoes, fior di latte mozzarella, fresh basil, and cold-pressed olive oil.",
          meta: "Veg · Hand-Stretched"
        }
      ]
    },
    {
      id: "burgers",
      title: "Sliders, Dimsum & Healthy Bowls",
      subtitle: "All-day Continental & Asian comfort plates",
      items: [
        {
          name: "Signature Trio Brioche Sliders",
          price: "₹465",
          desc: "Three sesame brioche sliders layered with crispy herb patties, mint-avocado mayo, and golden fries.",
          meta: "Veg · Served with Fries"
        },
        {
          name: "Avocado Quinoa Pomegranate Bowl",
          price: "₹515",
          desc: "Chilled herb-dressed quinoa crowned with sliced Hass avocado, ruby pomegranate, microgreens, and basil oil.",
          meta: "Veg · Light & Fresh"
        },
        {
          name: "Steamed Edamame & Truffle Dimsum",
          price: "₹445",
          desc: "Six delicate handcrafted crystal dumplings served steaming in a bamboo basket with house chili oil.",
          meta: "Veg · Asian Kitchen"
        },
        {
          name: "Smoky Peri Peri Chicken Burger",
          price: "₹495",
          desc: "Juicy char-grilled chicken fillet, aged cheddar melt, house slaw, and spiced potato wedges.",
          meta: "Non-Veg · Served with Wedges"
        }
      ]
    }
  ];

  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const searchInput = document.getElementById("menu-search-input");

  const params = new URLSearchParams(window.location.search);
  let activeCategory = params.get("cat") || "all";
  if (!["all", "bakery", "coffee", "italian", "burgers"].includes(activeCategory)) {
    activeCategory = "all";
  }
  let searchQuery = "";

  const syncActiveButtons = () => {
    filterButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-filter") === activeCategory);
    });
  };

  const renderMenu = () => {
    const q = searchQuery.trim().toLowerCase();
    const visibleSections = MENU_SECTIONS.filter(
      (sec) => activeCategory === "all" || sec.id === activeCategory
    )
      .map((sec) => {
        const filteredItems = sec.items.filter((item) => {
          if (!q) return true;
          return (
            item.name.toLowerCase().includes(q) ||
            item.desc.toLowerCase().includes(q) ||
            item.meta.toLowerCase().includes(q)
          );
        });
        return { ...sec, items: filteredItems };
      })
      .filter((sec) => sec.items.length > 0);

    if (visibleSections.length === 0) {
      root.innerHTML =
        '<div class="menu-empty"><p>No dishes match your search. Try clearing your filter or search for "Rose Latte" or "Pizza".</p></div>';
      return;
    }

    root.innerHTML = visibleSections
      .map(
        (sec) => `
      <div class="menu-category-block">
        <div class="menu-category-header">
          <h2>${sec.title}</h2>
          <span>${sec.subtitle}</span>
        </div>
        <div class="menu-items-grid">
          ${sec.items
            .map(
              (item) => `
            <article class="menu-item-card">
              <div>
                <div class="menu-item-card__top">
                  <h3 class="menu-item-card__name">${item.name}</h3>
                  <span class="menu-item-card__price">${item.price}</span>
                </div>
                <p class="menu-item-card__desc">${item.desc}</p>
              </div>
              <div class="menu-item-card__meta">${item.meta}</div>
            </article>`
            )
            .join("")}
        </div>
      </div>`
      )
      .join("");
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-filter") || "all";
      syncActiveButtons();
      renderMenu();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      searchQuery = event.target.value || "";
      renderMenu();
    });
  }

  syncActiveButtons();
  renderMenu();
})();
