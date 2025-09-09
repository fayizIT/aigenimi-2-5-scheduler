import AppRoutes from "./routes/UserRoutes";
import "./index.css";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  return (
    <>
    

          <AppRoutes />
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar
        closeOnClick
        pauseOnHover={false}
        draggable={false}
        theme="light"
        toastClassName={() =>
          `
          relative flex p-4 min-h-10 rounded-md justify-between overflow-hidden cursor-pointer 
          text-white border 
          shadow-[inset_0_5.61px_16.83px_#FFFFFF3D,0_25.24px_22.44px_#9D2F0036,inset_0_-16.83px_22.44px_#FFFFFF38,0_5.61px_11.22px_#9D2F001F,inset_0_0_8.41px_#FFFFFF33,0_2.8px_2.8px_#9D2F0014,inset_0_-1.4px_2.24px_#FFFFFF1A,inset_0_0_5.61px_#FFFFFF80]
          ` +
          `bg-[radial-gradient(50.19%_67.5%_at_49.73%_50%,_#DA7255_0%,_#9D0000_100%)] 
          bg-no-repeat`
        }
        toastStyle={{
          color: "white",
        }}
        closeButton={({ closeToast }) => (
          <button onClick={closeToast} className="text-white ml-4">
            ✕
          </button>
        )}
      />
    </>
  );
};

export default App;
