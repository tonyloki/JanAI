# JanAI Copilot Assistant

JanAI is a comprehensive, intuitive, and accessible AI-based government scheme eligibility assistant tailored for rural communities. It simplifies the complex process of discovering, understanding, and applying for relevant government benefits through a simple, localized interface.

## 🌟 Key Features

- **Rural-Friendly Dashboard:** A highly visual, straightforward UI with clear typography and accessible navigation designed specifically for rural users.
- **Chat Assistant (Copilot):** An interactive conversational interface for answering queries regarding schemes, application processes, and benefits in simple, accessible language.
- **Family Benefit Calculator:** An intelligent module that aggregates and calculates potential scheme benefits for entire households simultaneously.
- **Rule-Based Eligibility Engine:** Accurately determines scheme eligibility based on precise user demographics, employment status, and location inputs.
- **Document Gap Detector:** Identifies missing documents required for specific scheme applications and provides actionable guidance on how to procure them.

## 🛠️ Technology Stack

- **Core:** React 19 + TypeScript
- **Build Tool:** Vite
- **Routing:** React Router v7
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Styling:** Vanilla CSS built on a robust, modern design system

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed to run the application locally:
- [Node.js](https://nodejs.org/en) (v18 or higher recommended)
- npm or yarn

### Installation & Setup

1. **Navigate to the project directory:**
   ```bash
   cd pb
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   *The application will typically be available at `http://localhost:5173/`.*

4. **Build for production:**
   ```bash
   npm run build
   ```

## 📂 Key Architecture

- `src/pages/VillageDashboardPage.tsx`: The main overview and entry point for users to navigate and discover services.
- `src/pages/FamilyCalculatorPage.tsx`: Dedicated interface for adding family members and cross-evaluating group benefits.
- `src/pages/ChatAssistantPage.tsx`: The primary AI copilot conversational interface.
- `src/components/layout/`: Contains shared responsive layouts, navigation bars, and wrappers (e.g., `PageWrapper.tsx`).
- `src/index.css`: Defines the global design system, custom CSS variables, rural-friendly UI tokens, and base utilities.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page or submit a pull request.
