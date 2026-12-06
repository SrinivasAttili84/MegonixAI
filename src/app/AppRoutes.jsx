import { Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/layout/index.js';
import {
  HomePage,
  NotFoundPage,
  PlaceholderPage,
  ServicesPage,
  TrainingPage,
} from '@/pages/index.js';
import { ROUTES } from '@/constants/index.js';

/**
 * Central route table. Every page is nested under the shared <Layout />.
 * To add a page: create it in src/pages, then add one <Route> here and a ROUTES constant.
 */
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path={ROUTES.SERVICES} element={<ServicesPage />} />
        <Route path={ROUTES.TRAINING} element={<TrainingPage />} />
        <Route path={ROUTES.OUR_WORK} element={<PlaceholderPage title="Our Work" />} />
        <Route path={ROUTES.ABOUT} element={<PlaceholderPage title="About Us" />} />
        <Route path={ROUTES.CAREERS} element={<PlaceholderPage title="Careers" />} />
        <Route path={ROUTES.CONTACT} element={<PlaceholderPage title="Contact" />} />
        <Route path={ROUTES.PRIVACY} element={<PlaceholderPage title="Privacy Policy" />} />
        <Route path={ROUTES.TERMS} element={<PlaceholderPage title="Terms of Service" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
