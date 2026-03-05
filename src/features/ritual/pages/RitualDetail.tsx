import { useParams } from "react-router-dom";
import { useRitualDetail } from "../hooks/useRituals";
import { LoadingState } from "@/shared/components/ui/StatusStates";

export function RitualDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: ritual, isLoading, isError } = useRitualDetail(id!);
  console.log(ritual);

  if (isLoading) {
    return <LoadingState />;
  }

  if (isError || !ritual) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-lg text-muted-foreground">Ritual not found</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold">{ritual.name}</h1>
    </div>
  );
}
