document.querySelector("#add").addEventListener("click", function () {
    var userInput1 = document.querySelector("#input1");
    var userInput2 = document.querySelector("#input2");
    add(+userInput1.value, +userInput2.value);
});
function add(input1, input2) {
    console.log(input1 + input2);
}
//type assertion: telling the compiler that we know better than it does about the type of a variable
// "!" non-null operator, making sure that the element is existed
//"as" keyword is used for type assertion, making sure that the element is visible to the webpage
