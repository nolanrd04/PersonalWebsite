import AgentPage from './AgentPage';

const dir = '/assets/images/schedule_manager';

const features = [
  {
    title: '1. Upload & Merge',
    image: `${dir}/Screenshot 2026-12-02 121115.png`,
    description:
      'The user uploads .xml exports of Microsoft Project files. Multiple uploads can be merged into one to identify task clashes, where individuals, crews, equipment, or other items overlap and create conflicts. The schedule can then be opened in a chat, so the user can work alongside an LLM to make whatever changes are necessary.',
  },
  {
    title: '2. Chat & Live Visualization',
    image: `${dir}/Screenshot 2026-12-02 121247.png`,
    description:
      'A visualization is rendered alongside the chat so the user can see changes being made in real time. The user can also make changes manually alongside the LLM, and the LLM is made aware of them.',
  },
  {
    title: '3. Highlighting & Sub-Schedules',
    image: `${dir}/Screenshot 2026-12-02 121400.png`,
    description:
      'The user can view specific fields in the schedule, like crews or equipment, to quickly identify information. The LLM can also create sub-schedules from these items.',
  },
  {
    title: '4. Version Control',
    image: `${dir}/Screenshot 2026-12-02 121428.png`,
    description:
      'Schedules are version-controlled in case the user needs to roll back or compare versions.',
  },
  {
    title: '5. Export',
    image: `${dir}/Screenshot 2026-12-02 121456.png`,
    narrow: true,
    description:
      'Schedules can be exported to .xml so they can be re-opened in Microsoft Project.',
  },
];

export default function ProjectManager() {
  return (
    <AgentPage
      title="Project Manager"
      tagline="An AI assistant for running project schedules"
      description="This agent takes Microsoft Project schedules, merges them, and finds where crews, equipment, or people are double-booked. The user can then resolve those clashes by working with an LLM in chat or by editing the chart directly, and export the result back to Microsoft Project."
      features={features}
    />
  );
}
