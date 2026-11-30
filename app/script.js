
const recipes = [
    {
        id: 1,
        name: "계란 볶음밥",
        image: "🍳",
        time: "15분",
        ingredients: ["계란", "밥", "대파", "간장"],
        description: "간단한 재료로 만들 수 있는 든든한 볶음밥입니다.",
        steps: [
            "대파를 잘게 썰어 준비합니다.",
            "팬에 기름을 두르고 대파를 볶습니다.",
            "계란을 넣고 가볍게 익힙니다.",
            "밥을 넣고 간장을 넣어 골고루 볶습니다."
        ]
    },
    {
        id: 2,
        name: "김치볶음밥",
        image: "🍚",
        time: "20분",
        ingredients: ["김치", "밥", "계란", "참기름"],
        description: "남은 김치를 활용할 수 있는 대표적인 한 끼 메뉴입니다.",
        steps: [
            "김치를 먹기 좋은 크기로 자릅니다.",
            "팬에 김치를 넣고 볶습니다.",
            "밥을 넣고 김치와 함께 볶습니다.",
            "참기름을 넣고 계란 프라이를 올립니다."
        ]
    },
    {
        id: 3,
        name: "토마토 파스타",
        image: "🍝",
        time: "25분",
        ingredients: ["파스타면", "토마토소스", "마늘", "양파"],
        description: "토마토소스를 활용한 간단한 파스타입니다.",
        steps: [
            "끓는 물에 파스타면을 삶습니다.",
            "마늘과 양파를 잘게 썰어 볶습니다.",
            "토마토소스를 넣고 끓입니다.",
            "삶은 면을 넣고 소스와 섞습니다."
        ]
    },
    {
        id: 4,
        name: "참치 주먹밥",
        image: "🍙",
        time: "10분",
        ingredients: ["밥", "참치", "김", "마요네즈"],
        description: "간단하게 만들 수 있는 간식 또는 한 끼 메뉴입니다.",
        steps: [
            "참치의 기름을 제거합니다.",
            "밥에 참치와 마요네즈를 넣습니다.",
            "김을 잘게 부수어 넣습니다.",
            "재료를 골고루 섞고 동그랗게 뭉칩니다."
        ]
    },
    {
        id: 5,
        name: "된장찌개",
        image: "🍲",
        time: "30분",
        ingredients: ["된장", "두부", "애호박", "양파"],
        description: "채소와 두부를 넣어 끓이는 한국의 대표적인 찌개입니다.",
        steps: [
            "애호박과 양파, 두부를 먹기 좋게 자릅니다.",
            "냄비에 물을 넣고 된장을 풉니다.",
            "채소를 넣고 끓입니다.",
            "두부를 넣고 조금 더 끓여 완성합니다."
        ]
    },
    {
        id: 6,
        name: "감자전",
        image: "🥔",
        time: "20분",
        ingredients: ["감자", "소금", "식용유"],
        description: "감자를 갈아 바삭하게 부쳐 먹는 간단한 요리입니다.",
        steps: [
            "감자의 껍질을 벗기고 강판에 갑니다.",
            "간 감자에 소금을 약간 넣습니다.",
            "팬에 기름을 두르고 반죽을 얇게 펼칩니다.",
            "앞뒤로 노릇하게 부쳐 완성합니다."
        ]
    }
];

const recipeList = document.getElementById("recipe-list");
const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");
const allButton = document.getElementById("all-button");
const favoriteButton = document.getElementById("favorite-button");
const listTitle = document.getElementById("list-title");
const emptyMessage = document.getElementById("empty-message");
const detailSection = document.getElementById("recipe-detail");
const detailContent = document.getElementById("detail-content");
const closeDetailButton = document.getElementById("close-detail");

let favorites = JSON.parse(localStorage.getItem("my-recipe-favorites") || "[]");
let currentFilter = "all";

// 사용자 행동을 브라우저에 기록한다.
function recordEvent(eventName, data = {}) {
    const events = JSON.parse(
        localStorage.getItem("my-recipe-events") || "[]"
    );

    events.push({
        event: eventName,
        data: data,
        timestamp: new Date().toISOString()
    });

    localStorage.setItem("my-recipe-events", JSON.stringify(events));
}

// 레시피 목록을 화면에 표시한다.
function renderRecipes(recipeData) {
    recipeList.innerHTML = "";

    emptyMessage.hidden = recipeData.length !== 0;

    recipeData.forEach(recipe => {
        const isFavorite = favorites.includes(recipe.id);

        const card = document.createElement("article");
        card.className = "recipe-card";

        card.innerHTML = `
            <div class="recipe-image">${recipe.image}</div>
            <div class="recipe-info">
                <h3>${recipe.name}</h3>
                <p>⏱ ${recipe.time}</p>
                <p>재료: ${recipe.ingredients.join(", ")}</p>
                <div class="recipe-actions">
                    <button class="detail-button" data-id="${recipe.id}">
                        상세 보기
                    </button>
                    <button class="favorite-toggle" data-id="${recipe.id}">
                        ${isFavorite ? "♥" : "♡"}
                    </button>
                </div>
            </div>
        `;

        recipeList.appendChild(card);
    });
}

// 검색 기능
function searchRecipes() {
    const keyword = searchInput.value.trim().toLowerCase();

    if (!keyword) {
        showCurrentList();
        return;
    }

    recordEvent("ingredient_search_submitted", {
        keyword: keyword
    });

    const results = recipes.filter(recipe => {
        const nameMatches = recipe.name.toLowerCase().includes(keyword);

        const ingredientMatches = recipe.ingredients.some(ingredient =>
            ingredient.toLowerCase().includes(keyword)
        );

        return nameMatches || ingredientMatches;
    });

    currentFilter = "search";
    listTitle.textContent = `"${keyword}" 검색 결과`;
    updateFilterButtons();
    renderRecipes(results);
}

// 현재 선택된 목록을 표시한다.
function showCurrentList() {
    detailSection.hidden = true;

    if (currentFilter === "favorite") {
        const favoriteRecipes = recipes.filter(recipe =>
            favorites.includes(recipe.id)
        );

        listTitle.textContent = "즐겨찾기";
        renderRecipes(favoriteRecipes);
    } else {
        currentFilter = "all";
        listTitle.textContent = "전체 레시피";
        renderRecipes(recipes);
    }

    updateFilterButtons();
}

// 상세 정보 표시
function showRecipeDetail(recipeId) {
    const recipe = recipes.find(item => item.id === recipeId);

    if (!recipe) return;

    recordEvent("recipe_detail_viewed", {
        recipe_id: recipe.id,
        recipe_name: recipe.name
    });

    detailContent.innerHTML = `
        <div class="recipe-image">${recipe.image}</div>
        <h2>${recipe.name}</h2>
        <p>⏱ 조리 시간: ${recipe.time}</p>

        <h3>필요한 재료</h3>
        <ul>
            ${recipe.ingredients.map(item => `<li>${item}</li>`).join("")}
        </ul>

        <h3>조리 방법</h3>
        <ol>
            ${recipe.steps.map(step => `<li>${step}</li>`).join("")}
        </ol>

        <h3>이 레시피를 공유하고 싶나요?</h3>
        <button id="share-intent-button" class="detail-button">
            공유하고 싶어요
        </button>
    `;

    detailSection.hidden = false;
    detailSection.scrollIntoView({ behavior: "smooth" });

    document.getElementById("share-intent-button")
        .addEventListener("click", () => {
            recordEvent("recipe_share_intent_submitted", {
                recipe_id: recipe.id
            });

            alert("의견이 기록되었습니다. 감사합니다!");
        });
}

// 즐겨찾기 추가 및 해제
function toggleFavorite(recipeId) {
    if (favorites.includes(recipeId)) {
        favorites = favorites.filter(id => id !== recipeId);
    } else {
        favorites.push(recipeId);

        recordEvent("favorite_added", {
            recipe_id: recipeId
        });
    }

    localStorage.setItem(
        "my-recipe-favorites",
        JSON.stringify(favorites)
    );

    showCurrentList();
}

// 필터 버튼 디자인 변경
function updateFilterButtons() {
    allButton.classList.toggle("active", currentFilter === "all");
    favoriteButton.classList.toggle("active", currentFilter === "favorite");
}

// 버튼 이벤트 연결
searchButton.addEventListener("click", searchRecipes);

searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        searchRecipes();
    }
});

allButton.addEventListener("click", () => {
    searchInput.value = "";
    currentFilter = "all";
    showCurrentList();
});

favoriteButton.addEventListener("click", () => {
    searchInput.value = "";
    currentFilter = "favorite";
    showCurrentList();
});

recipeList.addEventListener("click", event => {
    const detailButton = event.target.closest(".detail-button");
    const favoriteToggle = event.target.closest(".favorite-toggle");

    if (detailButton) {
        showRecipeDetail(Number(detailButton.dataset.id));
    }

    if (favoriteToggle) {
        toggleFavorite(Number(favoriteToggle.dataset.id));
    }
});

closeDetailButton.addEventListener("click", () => {
    detailSection.hidden = true;
});

// 처음 실행할 때 전체 레시피 표시
renderRecipes(recipes);
