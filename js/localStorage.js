const addNumberToLS = () => {
    const number = Math.ceil(Math.random() * 100);
    console.log(number);

    localStorage.setItem('number', number)

}

const setObjectToLS = () => {
    const customer = { name: 'rohim munsi', products: 3, price: 184531 };

    const customerJson = JSON.stringify(customer);
    localStorage.setItem("customer", customerJson);


}

const readObjectFromLS = () =>{
    const customerJSON = localStorage.getItem("customer");
    const customer = JSON.parse(customerJSON);
    console.log(customer);
}

const getNumberFromLS = () => {
    const number = localStorage.getItem("number");
    console.log("from local storage", number)
}