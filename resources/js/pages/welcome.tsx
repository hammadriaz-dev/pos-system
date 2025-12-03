import React, { useEffect } from 'react';
import { Head, usePage } from '@inertiajs/react';
import { Inertia } from '@inertiajs/react';
import { adminDashboard, managerDashboard, cashierDashboard } from '@/routes';

interface Props {
  auth?: {
    user?: {
      roles?: string[];
    };
  };
}

const Welcome: React.FC<Props> = ({ auth }) => {
  useEffect(() => {
    if (auth?.user?.roles?.length) {
      const roles = auth.user.roles.map(r => r.name); // Assuming Spatie roles are loaded with `name`

      // Redirect according to role
      if (roles.includes('admin')) {
        Inertia.visit(adminDashboard);
      } else if (roles.includes('manager')) {
        Inertia.visit(managerDashboard);
      } else if (roles.includes('cashier')) {
        Inertia.visit(cashierDashboard);
      }
    }
  }, [auth]);

  return (
    <>
      <Head title="Welcome">
        <link rel="preconnect" href="https://fonts.bunny.net" />
        <link
          href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
          rel="stylesheet"
        />
      </Head>

      <div className="flex justify-center items-center min-h-screen">
        <h1 className="text-3xl font-bold">Welcome to POS System</h1>
      </div>
    </>
  );
};

export default Welcome;
