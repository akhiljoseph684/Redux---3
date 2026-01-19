import store from "./store.js";
import { inc, dec } from "./countReducer.js";
import { inc10, dec10 } from "./increseBy10.js";

const increment = document.getElementById('inc');
const increment10 = document.getElementById('inc10');
const decrement = document.getElementById('dec');
const decrement10 = document.getElementById('dec10');

display()

increment.addEventListener('click', () => {
    store.dispatch({type: inc})
    display()
});

decrement.addEventListener('click', () => {
    store.dispatch({type: dec})
    display()
});

increment10.addEventListener('click', () => {
    store.dispatch({type: inc10})
    display()
});

decrement10.addEventListener('click', () => {
    store.dispatch({type: dec10})
    display()
});

function display(){
    let state = store.getState()
    console.log(`
        count: ${state.count.value}\n
        count10: ${state.count10.value}
        `)
}