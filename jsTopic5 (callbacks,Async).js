// async await >> promise chains >> callbackHell
//  best             better             good

// 1)  Sync in JS
// Synchronous: code runs in particular sequence of instructions
// Asynchronous: due to synchronous, sometimes important
// instructions get blocked due to prev instructions
// it allows to execute the next instructions immediately

// function hello() {
//   console.log("Hell0");
// }
// setTimeout(hello, 1000); // timeout; 2sec = 2000 miliSecond
// // 2 sec er por code run korbe
// console.log("Hellooo Bross1");
// console.log("Hellooo Bross2");

// setTimeout(() => {
//   console.log("Hellooo BrossTimeout");
// }, 100); // timeout 2nd way

// console.log("Hellooo Bross3");
// console.log("Hellooo Bross4");

// //2) CallBacks:
// function sum(a, b) {
//   console.log(a + b);
// }
// function calculator(a, b, sumCallback) {
//   sumCallback(a, b);
// }
// calculator(1, 2, sum);

// const heluu = () => {
//   console.log("Heluuu Mubangua");
// };
// setTimeout(heluu, 300);

//3) CallBack hell:
// function getData(dataId){ //2s
//     setTimeout(() => {
//         console.log("Data:",dataId);
//     },1500)
// };

// getData(456);
// getData(657);
// getData(889); eibhabe  dile 2s er por shb print hoijabe ekbare witouh delay

// function getData(dataId, getNextData) {
//   //2s
//   setTimeout(() => {
//     console.log("Data:", dataId);
//     if (getNextData) {
//       getNextData();
//     }
//   }, 500);
// }

// getData(456, () => {
//   getData(657, () => {
//     getData(889, () => {
//       getData(1002);
//     });
//   });
// });
// this is a callback hell problem

// 4) Promises (to solve callback hell problem):

// let promise = new Promise((resolve, reject) => {
//   console.log("I am a pr0mise");
//   // resolve("Success");
//   reject("some error occured");
// });

// let promise = getdata(123); runit on console
// if promise is fulfilled then promise.then((res) => {})
// if promise is not fulfilled then promise.catch((err) => {})

// const getPromise = () => {
//   return new Promise((resolve, reject) => {
//     console.log("I am a promise");
//     // resolve("Success")
//     reject("Error");
//   });
// };

// let prom = getPromise();
// prom.then((res) => {
//   console.log("Successful promise", res);
// });
// prom.catch((err) => {
//   console.log("Rejected promise", err);
// });

// function asyncFunc1() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("Async function1: Some data 1");
//       resolve("success");
//     }, 4100);
//   });
// }

// function asyncFunc2() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("Async function2: Some data 2");
//       resolve("success async");
//     }, 4100);
//   });
// }

// let pr1 = asyncFunc1();
// pr1.then((res) => {
//   console.log(res);
// });

// let pr2 = asyncFunc2();
// pr2.then((res) => {
//   console.log(res);
// });

// eibhabe function korle problem hocche pr1 and pr2 will be printed at the same time
// but we dont want that we want to get data 1 firsr the data 2

// promise chain
// let p1 = asyncFunc1();
// p1.then((res) => {
//   let p2 = asyncFunc2();
//   p2.then((res) => {});
// });

// // this is the proper way

// function getdata(dataId, getNextData) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("Get Data:", dataId);
//       resolve("successfull");
//       // reject("error")
//       if (getNextData) {
//         getNextData();
//       }
//     }, 500);
//   });
// }

// getdata(1).then((res) => {
//   console.log(res);
//   getdata(2).then(() => {
//     console.log(res);
//   });
// });

// // another professional way
// getdata(1).then((res) => {
//   console.log(res);
//   getdata(2).then(() => {
//     console.log(res);
//   });
// });

// // simplier version
// // promise chainin

// getdata(1)
//   .then((res) => {
//     return getdata(2);
//   })
//   .then((res) => {
//     console.log("SIMPLIER VERSION", res);
//   });

// difference between call back hell and promise chain

function getData(dataId, getNextData) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Get Data:", dataId);
      resolve("successfull");
      // reject("error")
      if (getNextData) {
        getNextData();
      }
    }, 1000);
  });
}
// call back hell
getData(456, () => {
  getData(657, () => {
    getData(889, () => {
      getData(1002);
    });
  });
});

// promise chain
getData(1)
  .then((res) => {
    return getData(2);
  })
  .then((res) => {
    return getData(3);
  })
  .then((res) => {
    console.log(res);
  });
// kaaj same dunotar

// 6) Asyns - Await: async always returns a promise

function api() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Weather data");
      resolve(200);
    }, 2000);
  });
}

api();
