import { createRoot } from 'react-dom/client'
import './index.css'
import {AppProvider} from "@/app/providers/AppProvider.tsx";

import { routeTree } from '@/app/routes/routeTree.gen.ts'
import {createRouter, RouterProvider} from "@tanstack/react-router";

const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router
    }
}

createRoot(document.getElementById('root')!).render(
  <AppProvider>
      <RouterProvider router={router} />
  </AppProvider>,
)
