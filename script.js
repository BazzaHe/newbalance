function updateSubcategory() {

let category = document.getElementById("category").value;
let subcategory = document.getElementById("subcategory");

subcategory.innerHTML = "<option value=''>Select Subcategory</option>";

let options = [];

if(category === "hardware"){
options = ["Laptop Issue", "Monitor Issue", "Keyboard / Mouse", "Printer", "Mobile Device", "Other"];
}

else if(category === "software"){
options = ["Application Error", "Software Install", "License Request", "Update Issue", "Other"];
}

else if(category === "network"){
options = ["WiFi Issue", "VPN Issue", "Internet Slow", "Network Drive", "Other"];
}

else if(category === "access"){
options = ["Password Reset", "Account Locked", "New System Access", "Permission Change", "Other"];
}

else if(category === "other"){
options = ["Other"];
}

for(let i = 0; i < options.length; i++){

let opt = document.createElement("option");
opt.value = options[i];
opt.text = options[i];

subcategory.appendChild(opt);

}

}