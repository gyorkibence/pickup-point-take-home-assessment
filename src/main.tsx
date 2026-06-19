import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@/styles/index.css";
import App from "@/App";
import GraphqlProvider from "@/components/GraphqlProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <GraphqlProvider>
      <App />
    </GraphqlProvider>
  </StrictMode>,
);
