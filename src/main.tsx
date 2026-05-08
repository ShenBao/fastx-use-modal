import { createRoot } from "react-dom/client";

import "./inject";

import App from "./App";

const root = document.getElementById("root")!;
const app = <App />;

createRoot(root).render(app);
