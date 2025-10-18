const form = document.getElementById("itemForm");
const input = document.getElementById("itemInput");
const errorMessage = document.getElementById("errorMessage");
const list = document.getElementById("daftar");

form.addEventListener("submit", function(event){
    event.preventDefault();
    
    if (input.value.trim() === "") {
        errorMessage.textContent("Harus Diisi!");
    } else {
        let itemBaru = document.createElement("li");
        itemBaru.textContent = input.value;
        list.append(itemBaru);
        input.value = "";
        errorMessage.textContent = "";
    }
})
