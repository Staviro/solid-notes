import type { Component } from "solid-js";
import "./app.scss";
import { Footer, Header } from "../components";
import { AboutFeature, HomeFeature } from "../features";
import { Route, Router } from "@solidjs/router";

const App: Component = () => {
  return (
    <>
      <Router>
        <Route component={HomeFeature} path="/"></Route>
        <Route component={AboutFeature} path="/about"></Route>
      </Router>
    </>
  );
};

export default App;
