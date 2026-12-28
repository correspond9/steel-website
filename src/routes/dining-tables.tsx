import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/dining-tables')({
  beforeLoad: () => { throw redirect({ href: '/ss-pvd-furniture/tables/dining-tables', statusCode: 301 }); },
});
