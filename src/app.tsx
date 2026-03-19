import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/app-routes";
import { ToastContainer } from "react-toastify";
import toastConfig from "./utils/toast-config";
import { FileContextProvider } from "./contexts/file-context";

function App() {
  return (
    <BrowserRouter>
      <FileContextProvider>
        <AppRoutes />
        <ToastContainer {...toastConfig} />
      </FileContextProvider>
    </BrowserRouter>
  );
}

export default App;
