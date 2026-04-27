// save user form
$(document).on("submit","#frmUserForm",function (e) { 
    e.preventDefault();
    saveUserForm();
});
//show user form
$(document).on("pageshow", "#pageChange", function () {
    showUserForm();
});


//check user form
function checkUserForm()
{
    //check for empty fields 
    return(
        $("#txtFirstName").val().trim() !== "" &&
        $("#txtLastName").val().trim() !== "" &&
        $("#datBirthDate").val().trim() !== "" &&
        $("#changePassword").val().trim() !== "" &&
        $("#numHeight").val().trim() !== "" &&
        $("#unitHeight").val().trim() !== "" &&
        $("#numStartWeight").val().trim() !== "" &&
        $("#unitStartWeight").val().trim() !== "" &&
        $("#slcSex").val().trim() !== "" &&
        $("#numGoalWeight").val().trim() !== "" &&
        $("#unitGoalWeight").val().trim() !== "" &&
        $("#slcEnergy").val().trim() !== ""

   )
}

//save user form
function saveUserForm()
{
    if(checkUserForm())
    {
        var user = {
            "FirstName": $("#txtFirstName").val(),
            "LastName": $("#txtLastName").val(),
            "BirthDate": $("#datBirthDate").val(),
            "NewPassword": $("#changePassword").val(),
            "Height": $("#numHeight").val(),
            "unitHeight" : $("#unitHeight").val(),
            "StartWeight": $("#numStartWeight").val(),
            "unitStartWeight" : $("#unitStartWeight").val(),
            "Sex": $("#slcSex").val(),
            "GoalWeight": $("#numGoalWeight").val(),
            "unitGoalWeight" : $("#unitGoalWeight").val(),
            "EnergyExp": $("#slcEnergy").val()
        };

        try
        {
            localStorage.setItem("user", JSON.stringify(user));
            alert("Saving Information");
            $.mobile.changePage("#pageHome");
        }
        catch(e)
        {
            /*
             *google browsers use different error
             constant 
             */
            if (window.navigator.vendor=="Google Inc.")
            {
                if(e == DOMException.QUOTA_EXCEEDED_ERR)
                {
                    alert("Error: Local Storage limit exceeds");
                }
                else if (e == QUOTA_EXCEEDED_ERR){
                    alert("Error: Saving to LOcal storage");
                }
                console.log(e);
            }
        }
    }
    else{
        alert("Please complete form properly")
    }
}

//show user form
function showUserForm()
{
    //load stored data
    try{
        var user=JSON.parse(localStorage.getItem("user"));
    }
    catch(e)
    {
         /*
        *google browsers use different error
        constant 
        */
        if (window.navigator.vendor==="Google Inc.")
        {
            if(e == DOMException.QUOTA_EXCEEDED_ERR)
            {
                    alert("Error: Local Storage limit exceeds");
            }
            else if (e == QUOTA_EXCEEDED_ERR){
                    alert("Error: Saving to LOcal storage");
            }
                console.log(e);
            }
    }
    if(user != null)
    {
        $("#txtFirstName").val(user.FirstName);
        $("#txtLastName").val(user.LastName);
        $("#datBirthDate").val(user.BirthDate);
        $("#changePassword").val(user.NewPassword);
        $("#numHeight").val(user.Height);
        $("#unitHeight").val(user.unitHeight);
        $("#numStartWeight").val(user.StartWeight);
        $("#unitStartWeight").val(user.unitStartWeight);
        $("#slcSex").val(user.Sex);
        $("#numGoalWeight").val(user.GoalWeight);
        $("#unitGoalWeight").val(user.unitGoalWeight);
        $("#slcEnergy").val(user.EnergyExp);
    }
}

