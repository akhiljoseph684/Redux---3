let initialValue = {
    value: 0
}
export let inc = 'INCREMENT'
export let dec = 'DECREMENT'

const countReducer = (state = initialValue, action) => {
    switch(action.type){
        case inc : return {value: state.value + 1};
        case dec : return {value: state.value - 1};
        default : return state
    }
}
export default countReducer;