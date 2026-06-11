import "./index.css";
import Example from "./components/Example";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export function App() {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="app">
        {<Example />}
      </div>
    </QueryClientProvider>
  );
}

export default App;
