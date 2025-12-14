function once(fn) {
  let called = false;
  return function(...args) {
    if (!called) {
      called = true;
      return fn(...args);
    }
  };
}

const helloOnce = once(() => console.log("Hello!"));
helloOnce();
helloOnce(); // will not run again
