import type { Navigate } from "../../types/domain";
import { Workspace } from "../../components/layout";
import { Button, Card, SectionHeader } from "../../components/ui";

export function AdminMentors({ navigate }: { navigate: Navigate }) {
  return (
    <Workspace navigate={navigate} active="Admin">
      <SectionHeader eyebrow="Admin ops" title="Mentor Approval Queue" description="Admin minimal untuk review mentor. Bisa ditunda jika ops masih manual." />
      <Card className="p-5">
        <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="font-display text-xl font-extrabold text-stride-ink">Dr. Aris Pratama</h2>
            <p className="text-sm text-[#5a6a80]">React, API Design, Portfolio Review • Pending review</p>
          </div>
          <div className="flex gap-2"><Button variant="outline">Reject</Button><Button>Approve</Button></div>
        </div>
      </Card>
    </Workspace>
  );
}
