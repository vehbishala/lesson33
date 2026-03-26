function validation(){}
    var name = document.getElementById("name").value;
    var valid_name_regex = /^[A-Za-z]+$/;

    var age = document.getElementById("age").value;
    var valid_age_regex = /^[0-9]+$/;

     var city = document.getElementById("city").value;

     if(! (name.match(valid_age_regex)) || ! (age.match(valid_age_regex)) || (city == "")){}
          if(! (name.match(valid_name_regex))){
            document.getElementById("name-error").style.visibility = "visible";
            document.getElementById("name").style.borderColor = "red"
          }else{
            document.getElementById("name-error").style.visibility = "visible";
            document.getElementById("name").style.borderColor = "red"

            if(! (name.match(valid_name_regex))){
            document.getElementById("name-error").style.visibility = "visible";
            document.getElementById("name").style.borderColor = "red"
          }else{
            document.getElementById("name-error").style.visibility = "visible";
            document.getElementById("name").style.borderColor = "red"
            
            if(! (name.match(valid_name_regex))){
            document.getElementById("name-error").style.visibility = "visible";
            document.getElementById("name").style.borderColor = "red"
          }else{
            document.getElementById("name-error").style.visibility = "visible";
            document.getElementById("name").style.borderColor = "red"
          }
     }
}