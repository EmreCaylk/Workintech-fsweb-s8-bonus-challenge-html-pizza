import { BrowserRouter as Router, Switch, Route } from "react-router-dom";

import Home from "./pages/Home";
import Success from "./pages/Success";

import "./App.css";

export default function App() {
  return (
    <Router>
      <Switch>
        <Route exact path="/">
          <Home />
        </Route>

        <Route path="/success">
          <Success />
        </Route>
      </Switch>
    </Router>
  );
}