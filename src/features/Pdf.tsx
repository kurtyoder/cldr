import PdfViewer from "../app/components/PdfViewer.tsx";
import {useParams} from "react-router";

export function Pdf() {
   const {id} = useParams();
   
   return (
      <PdfViewer url={'http://localhost:5000/api/pdf'} id={id!}/> 
   ) 
}