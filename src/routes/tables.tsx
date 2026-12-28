import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/tables')({
  beforeLoad: () => { throw redirect({ href: '/ss-pvd-furniture/tables', statusCode: 301 }); },
});
