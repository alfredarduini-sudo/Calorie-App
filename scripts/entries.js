//weight entry
$(document).on("pageshow", "#pageWeightEnt", function () {
    listRecords();
});

$(document).on("click", "#btnAddWeight", function (){
    $("#btnSubmitWeight").val("Add");
    $("#btnSubmitWeight").removeAttr("indexToEdit");
    clearRecordForm();
});

$(document).on("submit", "#frmNewWeight",function(e){
    e.preventDefault();
    var formOperation =$("#btnSubmitWeight").val();
    
    if(formOperation == "Add"){
        addRecord();
        $.mobile.changePage("#pageWeightEnt");
    }
    else if(formOperation == "Edit"){
        editRecord($("#btnSubmitWeight").attr("indexToEdit"));
        $("#btnSubmitWeight").removeAttr("indexToEdit");
        $.mobile.changePage("#pageWeightEnt");
    }
    return false;
    
});
$(document).on("click", "#btnClearWeight", function (){
    localStorage.removeItem("tbRecordsW");
    listRecords();
    alert("All Records have been deleted")
});

function addRecord(){
    if (checkRecordForm()){
        var record={
            "Date" : $('#datWeight').val(),
            "Weight" : $('#numNewWeight').val(),
            "Unit" : $('#unitNewWeight').val()
        };
        try
        {
            var tbRecordsW=JSON.parse(localStorage.getItem("tbRecordsW"));
            if(tbRecordsW == null){
                tbRecordsW=[];
            }
            tbRecordsW.push(record);
            localStorage.setItem("tbRecordsW", JSON.stringify(tbRecordsW));
            alert("Saving Information");

            listRecords();
        }
        catch(e){
            if(window.navigator.vendor==="Google Inc."){
                if (e ==DOMException.QUOTA_EXCEEDED_ERR){
                    alert("Error: Local Storage limit Exceeds");
                }
                else if(e == QUOTA_EXCEEDED_ERR){
                    alert("Error: Saving to Local Storage");
                }
                console.log(e);
            }
        }

    }
    else{
        alert("Please fill out form properly");
    }
}

function checkRecordForm(){
    if(($("#datWeight").val() != "") && ($("#numNewWeight").val() != "") && ($("#unitNewWeight").val() != "")){
        return true;
    }
    else{
        return false;
    }
}

function listRecords(){
    try{
        var tbRecordsW=JSON.parse(localStorage.getItem("tbRecordsW"));
        if(tbRecordsW != null){
            tbRecordsW.sort(compareDates);

            $("#tblWeight").html(
                "<thead>" +
                "<tr>"+
                "<th>Date</th>"+
                "<th>Weight</th>"+
                "<th>Unit</th>"+
                "<th></th>"+
                "</tr>"+
                "</thead>"+
                "<tbody>"+
                "</tbody>"
            );

            for(var i=0; i<tbRecordsW.length;i++){
                var rec=tbRecordsW[i];
                $("#tblWeight tbody").append(
                    "<tr>" +
                    "<td>"+ rec["Date"] +"</td>"+
                    "<td>" + rec["Weight"]+ "</td>"+
                    "<td>"+ rec["Unit"]+"</td>"+
                    "<td><a data-inline='true' data-mini='true' data-role='button' href='#pageNewWeight' onclick='callEdit("+i+")' data-icon='edit' data-iconpos='notext'></a>"+
                    "<a data-inline='true' data-mini='true' data-role='button' href='#' onclick='callDelete("+i+")' data-icon='delete' data-iconpos='notext'></a></td>"+
                    "</tr>"
                );
            }
            $('#tblWeight [data-role="button"]').button();
        }
        else{
            $("#tblWeight").html("");
        }
        return true;
    }
    catch(e){
        if(window.navigator.vendor==="Google Inc."){
                if (e ==DOMException.QUOTA_EXCEEDED_ERR){
                    alert("Error: Local Storage limit Exceeds");
                }
                else if(e == QUOTA_EXCEEDED_ERR){
                    alert("Error: Saving to Local Storage");
                }
                console.log(e);
            }
    }
}

function compareDates(a, b){
    var x=new Date(a["Date"]);
    var y=new Date(b["Date"]);

    if(x>y){
        return 1;
    }
    else if(x<y){
        return -1;
    }
    else{
        return 0;
    }
}

function callEdit(index){
    $("#btnSubmitWeight").attr("indexToEdit", index);
    $("#btnSubmitWeight").val("Edit");
    showRecordForm(index);
}

function editRecord(index){
    if (checkRecordForm()){
        var record={
            "Date" : $('#datWeight').val(),
            "Weight" : $('#numNewWeight').val(),
            "Unit" : $('#unitNewWeight').val()
        };
        try
        {
            var tbRecordsW=JSON.parse(localStorage.getItem("tbRecordsW"));
            if(tbRecordsW == null){
                tbRecordsW=[];
            }
            tbRecordsW[index] = record;
            localStorage.setItem("tbRecordsW", JSON.stringify(tbRecordsW));
            alert("Saving Information");
            listRecords();
        }
        catch(e){
            if(window.navigator.vendor==="Google Inc."){
                if (e ==DOMException.QUOTA_EXCEEDED_ERR){
                    alert("Error: Local Storage limit Exceeds");
                }
                else if(e == QUOTA_EXCEEDED_ERR){
                    alert("Error: Saving to Local Storage");
                }
                console.log(e);
            }
        }

    }
    else{
        alert("Please fill out form properly");
    }
}

function clearRecordForm(){
    
    $('#datWeight').val("");
    $('#numNewWeight').val("");
    return true;
}

function showRecordForm(index){
        try
        {
            var tbRecordsW=JSON.parse(localStorage.getItem("tbRecordsW"));
            var rec=tbRecordsW[index];
            $('#datWeight').val(rec["Date"]);
            $('#numNewWeight').val(rec["Weight"]);
            $('#unitNewWeight').val(rec["Unit"]);
        }
        catch(e){
            if(window.navigator.vendor==="Google Inc."){
                if (e ==DOMException.QUOTA_EXCEEDED_ERR){
                    alert("Error: Local Storage limit Exceeds");
                }
                else if(e == QUOTA_EXCEEDED_ERR){
                    alert("Error: Saving to Local Storage");
                }
                console.log(e);
            }
        }
}

function deleteRecord(index){
    try{
        var tbRecordsW=JSON.parse(localStorage.getItem("tbRecordsW"));
        tbRecordsW.splice(index, 1);

        if(tbRecordsW.length == 0){
            
            localStorage.removeItem("tbRecordsW");
        }
        else{
            localStorage.setItem("tbRecordsW", JSON.stringify(tbRecordsW));
        }
    }
    catch(e){
            if(window.navigator.vendor==="Google Inc."){
                if (e ==DOMException.QUOTA_EXCEEDED_ERR){
                    alert("Error: Local Storage limit Exceeds");
                }
                else if(e == QUOTA_EXCEEDED_ERR){
                    alert("Error: Saving to Local Storage");
                }
                console.log(e);
            }
        }
}

function callDelete(index){
    deleteRecord(index);
    listRecords();
}


//food entry
$(document).on("pageshow", "#pageCalorieEnt", function () {
    listRecordsC();
});

$(document).on("click", "#btnAddCalorie", function (){
    $("#btnSubmitCal").val("Add");
    $("#btnSubmitCal").removeAttr("indexToEdit");
    clearRecordFormC();
});

$(document).on("submit", "#frmNewCalories",function(e){
    e.preventDefault();
    var formOperation =$("#btnSubmitCal").val();
    
    if(formOperation == "Add"){
        addRecordC();
        $.mobile.changePage("#pageCalorieEnt");
    }
    else if(formOperation == "Edit"){
        editRecordC($("#btnSubmitCal").attr("indexToEdit"));
        $("#btnSubmitCal").removeAttr("indexToEdit");
        $.mobile.changePage("#pageCalorieEnt");
    }
    return false;
    
});
$(document).on("click", "#btnClearCalories", function (){
    localStorage.removeItem("tbRecordsC");
    listRecordsC();
    alert("All Records have been deleted")
});

function addRecordC(){
    if (checkRecordFormC()){
        var recordC={
            "Date" : $('#datCalorie').val(),
            "Food" : $('#selectedFood').val(),
            "Calories" : $('#selectedCalories').val()
        };
        try
        {
            var tbRecordsC=JSON.parse(localStorage.getItem("tbRecordsC"));
            if(tbRecordsC == null){
                tbRecordsC=[];
            }
            tbRecordsC.push(recordC);
            localStorage.setItem("tbRecordsC", JSON.stringify(tbRecordsC));
            alert("Saving Information");

            listRecordsC();
        }
        catch(e){
            if(window.navigator.vendor==="Google Inc."){
                if (e ==DOMException.QUOTA_EXCEEDED_ERR){
                    alert("Error: Local Storage limit Exceeds");
                }
                else if(e == QUOTA_EXCEEDED_ERR){
                    alert("Error: Saving to Local Storage");
                }
                console.log(e);
            }
        }

    }
    else{
        alert("Please fill out form properly");
    }
}

function checkRecordFormC(){
    if(($("#datCalorie").val() != "") && ($("#selectedFood").val() != "") && ($("#selectedCalories").val() != "")){
        return true;
    }
    else{
        return false;
    }
}

function listRecordsC(){
    try{
        var tbRecordsC=JSON.parse(localStorage.getItem("tbRecordsC"));
        if(tbRecordsC != null){
            tbRecordsC.sort(compareDates);

            $("#tblCalories").html(
                "<thead>" +
                "<tr>"+
                "<th>Date</th>"+
                "<th>Food</th>"+
                "<th>Calories</th>"+
                "<th></th>"+
                "</tr>"+
                "</thead>"+
                "<tbody>"+
                "</tbody>"
            );

            for(var i=0; i<tbRecordsC.length;i++){
                var rec=tbRecordsC[i];
                $("#tblCalories tbody").append(
                    "<tr>" +
                    "<td>"+ rec["Date"] +"</td>"+
                    "<td>" + rec["Food"]+ "</td>"+
                    "<td>"+ rec["Calories"]+"</td>"+
                    "<td><a data-inline='true' data-mini='true' data-role='button' href='#pageNewCalorieForm' onclick='callEditC("+i+")' data-icon='edit' data-iconpos='notext'></a>"+
                    "<a data-inline='true' data-mini='true' data-role='button' href='#' onclick='callDeleteC("+i+")' data-icon='delete' data-iconpos='notext'></a></td>"+
                    "</tr>"
                );
            }
            $('#tblCalories [data-role="button"]').button();
        }
        else{
            $("#tblCalories").html("");
        }
        return true;
    }
    catch(e){
        if(window.navigator.vendor==="Google Inc."){
                if (e ==DOMException.QUOTA_EXCEEDED_ERR){
                    alert("Error: Local Storage limit Exceeds");
                }
                else if(e == QUOTA_EXCEEDED_ERR){
                    alert("Error: Saving to Local Storage");
                }
                console.log(e);
            }
    }
}

function callEditC(index){
    $("#btnSubmitCal").attr("indexToEdit", index);
    $("#btnSubmitCal").val("Edit");
    showRecordFormC(index);
}

function editRecordC(index){
    if (checkRecordFormC()){
        var recordC={
            "Date" : $('#datCalorie').val(),
            "Food" : $('#selectedFood').val(),
            "Calories" : $('#selectedCalories').val()
        };
        try
        {
            var tbRecordsC=JSON.parse(localStorage.getItem("tbRecordsC"));
            if(tbRecordsC == null){
                tbRecordsC=[];
            }
            tbRecordsC[index] = recordC;
            localStorage.setItem("tbRecordsC", JSON.stringify(tbRecordsC));
            alert("Saving Information");
            listRecordsC();
        }
        catch(e){
            if(window.navigator.vendor==="Google Inc."){
                if (e ==DOMException.QUOTA_EXCEEDED_ERR){
                    alert("Error: Local Storage limit Exceeds");
                }
                else if(e == QUOTA_EXCEEDED_ERR){
                    alert("Error: Saving to Local Storage");
                }
                console.log(e);
            }
        }

    }
    else{
        alert("Please fill out form properly");
    }
}

function clearRecordFormC(){
    
    $('#datCalorie').val("");
    $('#selectedFood').val("");
    $('#selectedCalories').val("");
    return true;
}

function showRecordFormC(index){
        try
        {
            var tbRecordsC=JSON.parse(localStorage.getItem("tbRecordsC"));
            var rec=tbRecordsC[index];
            $('#datCalCalorie').val(rec["Date"]);
            $('#selectedFood').val(rec["Food"]);
            $('#selectedCalories').val(rec["Calories"]);
        }
        catch(e){
            if(window.navigator.vendor==="Google Inc."){
                if (e ==DOMException.QUOTA_EXCEEDED_ERR){
                    alert("Error: Local Storage limit Exceeds");
                }
                else if(e == QUOTA_EXCEEDED_ERR){
                    alert("Error: Saving to Local Storage");
                }
                console.log(e);
            }
        }
}

function deleteRecordC(index){
    try{
        var tbRecordsC=JSON.parse(localStorage.getItem("tbRecordsC"));
        tbRecordsC.splice(index, 1);

        if(tbRecordsC.length == 0){
            
            localStorage.removeItem("tbRecordsC");
        }
        else{
            localStorage.setItem("tbRecordsC", JSON.stringify(tbRecordsC));
        }
    }
    catch(e){
            if(window.navigator.vendor==="Google Inc."){
                if (e ==DOMException.QUOTA_EXCEEDED_ERR){
                    alert("Error: Local Storage limit Exceeds");
                }
                else if(e == QUOTA_EXCEEDED_ERR){
                    alert("Error: Saving to Local Storage");
                }
                console.log(e);
            }
        }
}

function callDeleteC(index){
    deleteRecordC(index);
    listRecordsC();
}

//display user greeting
$(document).on("pageshow", "#pageHome", function(){
    loadWelcome();
});

function loadWelcome(){
    var user = JSON.parse(localStorage.getItem("user"));
    var weights = JSON.parse(localStorage.getItem("tbRecordsW")) || [];

    if (!user) return;

    $("#welcomeName").text("Welcome, " + user.FirstName + " " + user.LastName + "!");

    if (weights.length > 0){
        weights.sort(compareDates);
        var recentWeight = weights[weights.length - 1];
        $("#welcomeWeight").text(recentWeight.Weight + " " + recentWeight.Unit);
    }else{
        $("#welcomeWeight").text("N/A");
    }

    $("#welcomeEnergy").text(user.EnergyExp);
}