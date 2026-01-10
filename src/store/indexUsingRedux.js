// import { createStore } from "redux";

// const initialState = { counter: 0, showCounter: true };

// // this the reducer function that will change the store
// const counterReducer = function (state = initialState, action) {
//   if (action.type === "increment") {
//     return {
//       counter: state.counter + 1,
//       showCounter: state.showCounter,
//     };
//   }
//   if (action.type === "decrement") {
//     return {
//       counter: state.counter - 1,
//       showCounter: state.showCounter,
//     };
//   }

//   if (action.type === "incrementBy") {
//     return {
//       counter: state.counter + action.value,
//       showCounter: state.showCounter,
//     };
//   }

//   if (action.type === "toggle") {
//     return {
//       counter: state.counter,
//       showCounter: !state.showCounter,
//     };
//   }

//   return state;
// };

// // this is the store that saves all the data
// const store = createStore(counterReducer);

// export default store;

// // // this the component that takes a slice of that data in the form of state
// // const counterSubscriber = () => {
// //   const state = store.getState();
// //   console.log(state);
// // };

// // // this is connection  of subscriber component to the store.
// // // As the data changes in the store the component that is subscribed for that data will run again
// // store.subscribe(counterSubscriber);

// // //these are the dispatch actions that will trigger the reducer function to change the data in the store.
// // store.dispatch({ type: "increment" });
// // store.dispatch({ type: "decrement" });
