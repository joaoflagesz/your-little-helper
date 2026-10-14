import { createFileRoute } from "@tanstack/react-router";
import { AthlexStore } from "./index";
export const Route = createFileRoute("/equipamentos")({ component: () => <AthlexStore initialCategory="Equipamentos" /> });
