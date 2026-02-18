import {Route, Routes} from "react-router";
import MainLayout from "@/app/layout/MainLayout.tsx";
import {Home} from "@/features/Home.tsx";
import {Pdf} from "@/features/Pdf.tsx";


export default function App() {
  return (
      <Routes>
        <Route element={<MainLayout/>}>
          <Route path="/" element={<Home/>}/>
          <Route path="/pdf/:id" element={<Pdf/>}/>
        </Route>
      </Routes>
  );
}
