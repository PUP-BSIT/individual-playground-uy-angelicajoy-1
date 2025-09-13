document.querySelector("#add")!.addEventListener("click", () => {
    const userInput1 = document.querySelector("#input1") as HTMLInputElement;
    const userInput2 = document.querySelector("#input2") as HTMLInputElement;
    add(+userInput1.value, +userInput2.value);
});

function add(input1: number, input2: number) {
    console.log(input1 + input2);
}
//type assertion: telling the compiler that we know better than it does about the type of a variable
// "!" non-null operator, making sure that the element is existed
//"as" keyword is used for type assertion, making sure that the element is visible to the webpage
