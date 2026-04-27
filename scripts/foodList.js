//make a list of foods to search

if (!localStorage.getItem("foodList")){
    const listFoods =[
        {name: "Test 500", calories: 500},
        {name: "Test 1000", calories: 1000},
        {name: "Test 2000", calories: 2000},
        {name: "Chicken (dark meat)", calories: 205},
        {name: "Ground Beef", calories: 289},
        {name: "Turkey", calories: 170},
        {name: "Pork Chops", calories: 202},
        {name: "Lamb Chop", calories: 202},
        {name: "Chicken (white meat)", calories: 173},
        {name: "Apple", calories: 95},
        {name: "Grapes", calories: 62},
        {name: "Pineapple", calories: 82},
        {name: "Strawberries", calories: 49},
        {name: "Watermelon", calories: 46},
        {name: "Lettuce", calories: 5},
        {name: "Celery", calories: 14},
        {name: "Corn", calories: 177},
        {name: "Potato", calories: 116},
        {name: "Bell Pepper", calories: 38},
        {name: "Tomato", calories: 36}
    ];
    localStorage.setItem("foodList", JSON.stringify(listFoods));
}

//ability to search for foods
function loadFoods(filter=""){
    let foodList = JSON.parse(localStorage.getItem("foodList")) || [];
    let list =$("#lsOfFood");
    
    list.empty();
    foodList
        .filter(f => f.name.toLowerCase().includes(filter.toLowerCase()))
        .forEach(f => {
            list.append(`
                <li>
                <a href="#"
                data-name="${f.name}"
                data-cal="${f.calories}">
                ${f.name} - ${f.calories} cal
                </a>
                </li>
                `);
        });

    list.listview("refresh");
}

$(document).on("click", "#lsOfFood a", function (e) {
    e.preventDefault();

    
    const foodName = $(this).data("name");
    const calories = $(this).data("cal");

    $("#selectedFood").val(foodName);
    $("#selectedCalories").val(calories);

    //refresh the calorie list after entry
    $("#foodSearch").val("");
    $("#lsOfFood").empty().listview("refresh")


    console.log(foodName, calories);
    alert(`${foodName} selected (${calories} cal)`);
});


$(document).on("input", "#foodSearch", function(){
    loadFoods($(this).val());
});

$(document).on("pageshow", "#pageNewCalorieForm", function(){
    loadFoods();
});