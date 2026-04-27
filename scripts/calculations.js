//change punds to kilograms
function lbToKg(lb){
    return lb * 0.453592;
}

//change in to cm
function inToCm(inches){
    return inches * 2.54;
}

//calculate the users age
function getAge(birthDate){
    var today = new Date();
    var usersDOB = new Date(birthDate);
    var age = today.getFullYear() - usersDOB.getFullYear();
    var m = today.getMonth() - usersDOB.getMonth();

    if (m < 0 || (m == 0 && today.getDate() < usersDOB.getDate())){
        age--;
    }

    return age
}

//BMR colculation
function getBMR(user, currentWeightKg, heightCM){
    var age = getAge(user.BirthDate);

    if (user.Sex === "Male"){
        return (10 * currentWeightKg) + (6.25 * heightCM) + (5 * age) + 5;
    }else{
        return (10 * currentWeightKg) + (6.25 * heightCM) + (5 * age) + 161;
    }
}

//Daily energy Expenditure multiplier 
function getActivityMult(level){
    switch(level){
        case "Sedentary" : return 1.2;
        case "Light" : return 1.375;
        case "Moderate" : return 1.55;
        case "HeavyActive" : return 1.727;
        case "ExtremeActive" : return 1.9;
        default: return 1.2;
    }
}

//calculate TDEE
function calculateTDEE(bmr, activitylevel){
    return bmr * getActivityMult(activitylevel);
}

//decreasing calorie intake fny 500 for losing two pounds each week
function calculateRecommendedCal(tdee){
    return Math.round(tdee - 500);
}

//caluculate time to reach goal
function calculateTime(currentWeight, goalWeight, unit){
    var currentLb = currentWeight;
    var goalLb = goalWeight;

    //convert kg to pounds fir calculations
    if(unit === "kg"){
        currentLb = currentWeight * 2.2;
        goalLb = goalLb * 2.2;
    }

    let weightLost = currentLb - goalLb;

    if (weightLost <= 0){
        return null;
    }

    //2 lbs per week
    let weeksNeeded = Math.ceil(weightLost / 2);

    let goalDate = new Date();
    goalDate.setDate(goalDate.getDate() + weeksNeeded * 7);

    //convert back to users used units 
    if (unit === "kg"){
        weightLost = weightLost / 2.2;
    }

    return{
        weightLost: Math.round(weightLost *10) /10,
        Unit: unit, 
        weeks: weeksNeeded,
        goalDate: goalDate
    };
}
