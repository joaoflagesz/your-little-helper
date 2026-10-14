import { createFileRoute } from "@tanstack/react-router";
import { AthlexStore } from "./index";
export const Route = createFileRoute("/acessorios")({ component: () => <AthlexStore initialCategory="Acessórios" /> });
