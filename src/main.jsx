import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom';
import App from './App';
import Dashboard from './components/page/dashboard/Dashboard.jsx';
import Team from './components/Team';
import Contacts from './components/page/contacts/Contacts.jsx';
import Invoices from './components/page/invoices/invoices.jsx';
import Form from './components/page/form/Form.jsx';
import Calendar from './components/page/calendar/Calendar.jsx';
import FAQ from './components/page/faq/Faq.jsx';
import BarChart from './components/page/barchart/BarChart.jsx';
import PieChart from './components/page/pieChart/PieChart.jsx';
import LineChart from './components/page/lineChart/LineChart.jsx';
import Geography from './components/page/geography/geography.jsx';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route index element={<Dashboard />} />
      <Route path="team" element={<Team />} />
      <Route path="contacts" element={<Contacts />} />
      <Route path="invoices" element={<Invoices />} />
      <Route path="form" element={<Form />} />
      <Route path="calendar" element={<Calendar />} />
      <Route path="faq" element={<FAQ />} />
      <Route path="bar" element={<BarChart />} />
      <Route path="pie" element={<PieChart />} />
      <Route path="line" element={<LineChart />} />
      <Route path="geography" element={<Geography />} />
    </Route>
  )
);

const container = document.getElementById('root');
if (!container) {
  throw new Error('Root element not found');
}

const root = createRoot(container);
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);