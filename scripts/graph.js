// display graph gauge on homepage 
$(document).on("pageshow", "#pageHome", function(){
    drawTodaysCalgraph();
});

//get current calories for today
function getTodayCalories(){
    const records = JSON.parse(localStorage.getItem("tbRecordsC")) || [];
    const today = new Date().toISOString().split("T")[0];

    return records.reduce((sum, r) => {
        if(r.Date === today){
            sum += Number(r.Calories);
        }
        return sum;
    }, 0);
}

//call the function recommended cal
function getTargetCal(){
    const user =JSON.parse(localStorage.getItem("user"));
    //const weights =JSON.parse(localStorage.getItem("tbRecordsW")) || [];
    if (!user) return 0;

    //weights.sort(compareDates);
    const latestWeight = user.GoalWeight;

    let weightKg = user.unitGoalWeight === "lb" ? lbToKg(user.GoalWeight): Number(user.GoalWeight);
    let heightCm =user.unitHeight === "in" ? inToCm(user.Height): Number(user.Height);

    const bmr = getBMR(user, weightKg, heightCm);
    const tdee = calculateTDEE(bmr, user.EnergyExp);

    return calculateRecommendedCal(tdee);
}

function drawCalGraphColor(current, target){
    if (current > target ) return "red";
    if (current >= target * 0.7) return "green";
    return "yellow";
}

function drawTodayCaloriesBackground(ctx, canvas){
    const centerX = canvas.width / 2;
    const centerY = canvas.height * 0.9;
    const radius = Math.min(canvas.width, canvas.height) * 0.4;

    ctx.beginPath();
    ctx.arc(
        centerX,
        centerY,
        radius,
        Math.PI,
        0,
        false
    );

    ctx.lineWidth = 15;
    ctx.strokeStyle = "#e0e0e0";
    ctx.stroke();
}

function drawTodayCalories(ctx, canvas, current, target, color){
    const centerX = canvas.width / 2;
    const centerY = canvas.height * 0.9;
    const radius = Math.min(canvas.width, canvas.height) * 0.4;

    const percent = target > 0 ? Math.min(current / target , 1) : 0;

    ctx.beginPath();
    ctx.arc(
        centerX,
        centerY,
        radius,
        Math.PI,
        Math.PI + (Math.PI * percent),
        false
    );

    ctx.lineWidth = 15;
    ctx.strokeStyle = color;
    ctx.stroke();
}

function drawTodaysCalgraph(){
    const canvas = document.getElementById("currentDailyCal");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const current = getTodayCalories();
    const target = getTargetCal();
    const status = drawCalGraphColor(current, target);

    let color = "#f1c40f";
    if(status === "green") color = "#2ecc71";
    if(status === "red") color = "#e74c3c";

    drawTodayCaloriesBackground(ctx, canvas);
    drawTodayCalories(ctx, canvas, current, target, color);
    drawCalorieText(ctx, canvas, current, target);

}

function drawCalorieText(ctx, canvas, current, target){
    ctx.font = "16px Arial";
    ctx.fillStyle = "#333";
    ctx.textAlign = "center";

    ctx.fillText(
        `${current} / ${target} kcal`, 
        canvas.width / 2,
        canvas.height * 0.75
    );
}

//display graph on calroie grpah page
$(document).on("pageshow", "#pageCalorieGraph", function(){
    drawCalgraph();
});

function drawCalgraph(){
    if(localStorage.getItem("tbRecordsC") === null){
        alert("no Records exsit");
        $(location).attr("herf", "#pagehome");
    }else{
        drawDailycaloriesTotals();
        //drawDailyCalorieGaol();
    }

}


function calculateDailyCalTotal(){
    let tbRecordsC = JSON.parse(localStorage.getItem("tbRecordsC") || []);

    let totals ={};

    tbRecordsC.forEach(rec => {
        let date = rec.Date;
        let cal = parseInt(rec.Calories, 10);
        if (!totals[date]){
            totals[date] = 0;
        }
        totals[date] += cal;
    });
    let dates = Object.keys(totals).sort();
    let calories = dates.map(d => totals[d]);

    return {dates, calories};
}

function drawDailycaloriesTotals(){
    let { dates, calories } = calculateDailyCalTotal();

    let canvas = document.getElementById("CalorieGraph");
    let ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let padding = 50;
    let width = canvas.width - padding * 2;
    let height = canvas.height - padding * 2;

    // Draw axes
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height + padding);
    ctx.lineTo(width + padding, height + padding);
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 2;
    ctx.stroke();

    if (calories.length === 0) return;

    let maxCal = Math.max(...calories);

    //y axis display
    let numLabels = 5;
    ctx.fillStyle="black";
    ctx.font ="12px Arial";

    for (let i = 0; i <= numLabels; i++) {
        let value = Math.round((maxCal / numLabels) * i);
        let y = padding + height - (value / maxCal) * height;

        ctx.fillText(value, padding - 35, y + 4);

        ctx.beginPath();
        ctx.moveTo(padding - 5, y);
        ctx.lineTo(width + padding, y);
        ctx.strokeStyle = "#ddd";
        ctx.lineWidth = 1;
        ctx.stroke();
    }
    // Draw line connecting points
    ctx.beginPath();
    calories.forEach((cal, i) => {
        let x = padding + (i / (calories.length - 1)) * width;
        let y = padding + height - (cal / maxCal) * height;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = "red";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw dots + labels
    calories.forEach((cal, i) => {
        let x = padding + (i / (calories.length - 1)) * width;
        let y = padding + height - (cal / maxCal) * height;

        // Dot
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = "red";
        ctx.fill();

        // Date label
        ctx.fillStyle = "black";
        ctx.font = "12px Arial";
        ctx.fillText(dates[i], x - 20, height + padding + 20);
    });
    let targetCal = getTargetCal();

    if (targetCal > 0) {
    let goalY = padding + height - (targetCal / maxCal) * height;

    ctx.beginPath();
    ctx.moveTo(padding, goalY);
    ctx.lineTo(width + padding, goalY);
    ctx.strokeStyle = "blue";
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "blue";
    ctx.font = "14px Arial";
    ctx.fillText("Goal: " + targetCal + " cal", width + padding - 120, goalY - 10);
    }
}

// draw weight graph
$(document).on("pageshow", "#pageWeightGraph", function(){
    drawWeightgraph();
});

function drawWeightgraph(){
    if(localStorage.getItem("tbRecordsW") === null){
        alert("no Records exsit");
        $(location).attr("herf", "#pagehome");
    }else{
        drawWeightLine();
        
    }

}
function drawWeightLine(){
    let tbRecordsW = JSON.parse(localStorage.getItem("tbRecordsW") || []);

    if (tbRecordsW.length ===0){
        return;
    }

    let dates = tbRecordsW.map(r=> r.Date);

    let weights = tbRecordsW.map(r => Number(r.Weight));

    let canvas = document.getElementById("WeightGraph");
    let ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let padding = 50;
    let width = canvas.width - padding * 2;
    let height = canvas.height - padding * 2;

    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height + padding);
    ctx.lineTo(width + padding, height + padding);
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 2;
    ctx.stroke();

    let maxWeight = Math.max(...weights);
    let numLabels = 5;

    ctx.fillStyle = "black";
    ctx.font = "12px Arial";

    for (let i = 0; i <= numLabels; i++) {
        let value = Math.round((maxWeight / numLabels) * i);
        let y = padding + height - (value / maxWeight) * height;

        ctx.fillText(value, padding - 35, y + 4);

        ctx.beginPath();
        ctx.moveTo(padding - 5, y);
        ctx.lineTo(width + padding, y);
        ctx.strokeStyle = "#ddd";
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    ctx.beginPath();
    weights.forEach((cal, i) => {
        let x = padding + (i / (weights.length - 1)) * width;
        let y = padding + height - (cal / maxWeight) * height;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = "green";
    ctx.lineWidth = 2;
    ctx.stroke();

    weights.forEach((cal, i) => {
        let x = padding + (i / (weights.length - 1)) * width;
        let y = padding + height - (cal / maxWeight) * height;

        // Dot
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = "Green";
        ctx.fill();

        // Date label
        ctx.fillStyle = "black";
        ctx.font = "12px Arial";
        ctx.fillText(dates[i], x - 20, height + padding + 20);
    });

    const user = JSON.parse(localStorage.getItem("user")) || {};
    let goalWeight = Number(user.GoalWeight);

    if (goalWeight > 0) {
    let goalY = padding + height - (goalWeight / maxWeight) * height;

    ctx.beginPath();
    ctx.moveTo(padding, goalY);
    ctx.lineTo(width + padding, goalY);
    ctx.strokeStyle = "blue";
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "blue";
    ctx.font = "14px Arial";
    ctx.fillText("Goal: " + goalWeight +" " +user.unitGoalWeight, width + padding - 120, goalY - 10);
    }
}