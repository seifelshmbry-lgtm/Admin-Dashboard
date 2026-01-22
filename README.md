# Admin Dashboard

A modern, responsive admin dashboard built with React and Material-UI. This comprehensive dashboard provides a complete solution for managing teams, contacts, invoices, and visualizing data through interactive charts.

## Features

- 📊 **Interactive Dashboard** - Real-time analytics with multiple chart types
- 👥 **Team Management** - Complete team member management system
- 📇 **Contacts Management** - Organize and manage contact information
- 💰 **Invoice Tracking** - Monitor invoices and balances
- 📅 **Calendar Integration** - Full calendar functionality
- 📈 **Data Visualization** - Bar charts, pie charts, line charts, and geography maps
- 🌓 **Dark/Light Mode** - Toggle between themes
- 📱 **Responsive Design** - Works seamlessly on all devices
- ✅ **Form Validation** - User profile forms with validation
- ❓ **FAQ Section** - Helpful frequently asked questions

## Tech Stack

- **React 18** - UI library
- **Material-UI (MUI)** - Component library
- **React Router** - Navigation
- **Nivo Charts** - Data visualization
- **FullCalendar** - Calendar component
- **React Hook Form** - Form management
- **Vite** - Build tool

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/admin-dashboard.git
cd admin-dashboard
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Page header component
│   ├── SideBar.jsx         # Navigation sidebar
│   ├── TopBar.jsx          # Top navigation bar
│   └── page/
│       ├── dashboard/      # Dashboard components
│       ├── team/           # Team management
│       ├── contacts/       # Contacts management
│       ├── invoices/       # Invoice tracking
│       ├── form/           # User forms
│       ├── calendar/       # Calendar view
│       ├── faq/            # FAQ page
│       ├── barchart/       # Bar chart visualization
│       ├── pieChart/       # Pie chart visualization
│       ├── lineChart/      # Line chart visualization
│       └── geography/       # Geography map
├── App.jsx                 # Main app component
└── main.jsx                # Entry point
```

## Features Overview

### Dashboard
- Overview cards with key metrics
- Interactive charts and graphs
- Recent transactions table
- Quick access to all features

### Team Management
- View team members in a data grid
- Filter and search functionality
- Access level management

### Contacts
- Comprehensive contact database
- Search and filter capabilities
- Detailed contact information

### Invoices
- Track invoice balances
- Payment status monitoring
- Financial overview

### Charts
- **Bar Chart** - Compare data across categories
- **Pie Chart** - Visualize proportions
- **Line Chart** - Track trends over time
- **Geography Map** - Geographic data visualization

## Customization

### Theme
The dashboard supports both light and dark modes. The theme preference is saved in localStorage.

### Adding New Pages
1. Create a new component in `src/components/page/`
2. Add a route in `src/main.jsx`
3. Add a menu item in `src/components/SideBar.jsx`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Author

Developed with ❤️ for modern businesses

---

For more information, please visit our [documentation](https://github.com/yourusername/admin-dashboard/wiki).
