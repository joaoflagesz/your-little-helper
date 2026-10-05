import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-3xl font-bold">Novo projeto</h1>
        <p className="mt-2 text-muted-foreground">
          Este espaço está pronto para começar.
        </p>
      </div>
    </main>
  );
}
