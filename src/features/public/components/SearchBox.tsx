import { Search } from "lucide-react";
import type { Navigate } from "../../../types/domain";
import { Button, Input } from "../../../components/ui";

export function SearchBox({ navigate }: { navigate: Navigate }) {
  return (
    <div className="mt-8 flex max-w-2xl flex-col gap-3 rounded-stride border border-stride-line bg-white p-3 shadow-stride sm:flex-row">
      <Input icon={<Search size={18} />} defaultValue="React portfolio review" ariaLabel="Search skill or problem" />
      <Button className="sm:min-w-32" onClick={() => navigate("search")}>Search</Button>
    </div>
  );
}
