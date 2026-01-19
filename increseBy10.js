let initialValue = {
    value: 0
};
export let inc10 = 'INCREMENT10'
export let dec10 = 'DECREMENT10'

const increseBy10 = (state = initialValue, action) => {
    switch(action.type){
        case inc10 : return {value: state.value + 10};
        case dec10 : return {value: state.value - 10};
        default : return state
    }
}
export default increseBy10;