const parent = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "Hello, React1!"),
    React.createElement("h2", {}, "Hello, React1!"),
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement("h1", {}, "Hello, React1!"),
    React.createElement("h2", {}, "Hello, React1!"),
  ]),
]);

const heading = React.createElement(
  "h1",
  { id: "heading", abc: "abc" },
  "Hello, React1!"
);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
console.log(parent);
