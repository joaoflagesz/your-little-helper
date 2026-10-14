import { createFileRoute } from "@tanstack/react-router";
import { AthlexStore } from "./index";
export const Route = createFileRoute("/ofertas")({ component: () => <AthlexStore initialCategory="Ofertas" /> });
