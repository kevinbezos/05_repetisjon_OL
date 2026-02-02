
import React from "react";
import { createRoot } from "react-dom/client";
import {Application} from "./components/app/application.js";

createRoot(document.getElementById("root")!).render(
    React.createElement("h1", null, <Application/>)
);