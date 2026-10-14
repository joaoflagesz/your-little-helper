import { createFileRoute } from "@tanstack/react-router";
import { AthlexStore } from "./index";
export const Route = createFileRoute("/calcados")({ component: () => <AthlexStore initialCategory="Calçados" /> });
