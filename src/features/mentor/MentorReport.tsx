import type { Navigate } from "../../types/domain";
import { FormPage, Workspace } from "../../components/layout";
import { Button, Card, Field, Textarea } from "../../components/ui";

export function MentorReport({ navigate }: { navigate: Navigate }) {
  return (
    <Workspace navigate={navigate} active="Reports">
      <FormPage title="Submit Learning Report" description="Mentor menutup sesi dengan problems discussed, solution/feedback, dan next steps.">
        <Card className="p-6">
          <Field label="Problems discussed"><Textarea placeholder="Apa masalah utama yang dibahas?" /></Field>
          <Field label="Solution / feedback given"><Textarea placeholder="Feedback atau solusi apa yang diberikan?" /></Field>
          <Field label="Next steps"><Textarea placeholder="Apa action item untuk mentee?" /></Field>
          <Button className="mt-6">Submit report</Button>
        </Card>
      </FormPage>
    </Workspace>
  );
}
