/* add a value to the password text field*/
function addValueToPassword(button){
    var currVal=$("#passcode").val();

        if (button == "bksp"){
            $("#passcode").val(currVal.substring(0, currVal.length-1));
        }
        else{
            $("#passcode").val(currVal.concat(button));
        }
    
}


/* this will display allow the user to enter the website
*/
$(document).on("click", "#btnEnter", function () {
    var password = getPassword();

    if ($("#passcode").val() == password) {

        if (localStorage.getItem("user") == null) {
            $.mobile.changePage("#pageChange");
        } else {
            $.mobile.changePage("#pageHome");
        }

    } else {
        alert("Incorrect password");
    }
});


/* get password from local storage*/
function getPassword(){
    if(typeof(Storage) == "undefined"){
        alert("Your browser does not support HTML5 local storage.");
    }
    else if(localStorage.getItem("user") != null){
        return JSON.parse(localStorage.getItem("user")).NewPassword;    }
    else{
        /* default password */
        return "1234";
    }
}

/* may use later commented out for now
function loadUsers(){
    var stored =localStorage.getItem("user");
    if (!stored) return;

    var user =JSON.parse(stored);
    $("#userInfo").empty();

    $("#userInfo").append(
        "First Name: " + user.FirstName +
        "<br>Last Name: " +user.LastName +
        "<br>Birth Date: " +user.BirthDate +
        "<br>Sex: " +user.Sex +
        "<br>Height: " +user.Height +
        "<br>Start Weight: " +user.StartWeight+
        "<br>Goal Weight: " +user.GoalWeight +
        "<br>Daily Energy: " +user.EnergyExp +
        "<br><br>"
    );

    $("#userInfo").append(
        "<a href='#pageChange' data-mini='true' id='btnUserUpdate' data-role='button' data-icon='edit' data-iconpos='left' data-inline='true'>Edit profile</a>"
    );

    $('#btnUserUpdate').button();
}

$(document).on("pagebeforeshow", "#pageData", function () {
    loadUsers();
});
*/
