import React, {useEffect, useState,useRef} from "react";
import mammoth from 'mammoth';

import { Editor } from '@tinymce/tinymce-react';



function Main({ profile, setTitle }) {

  const [htmlContent, setHtmlContent] = useState('');

  const editorRef = useRef(null);
  const log = () => {
    if (editorRef.current) {
      console.log(editorRef.current.getContent());
    }
  };

  const handleFileChange = async (event) => {
    const file = event.target.files[0];

    if (file) {
      const html = await convertDocxToHtml(file);
      setHtmlContent(html);
    }
  };

  const convertDocxToHtml = async (docxFile) => {
    try {
      const result = await mammoth.convertToHtml({ arrayBuffer: docxFile });
      return result.value;
    } catch (error) {
      console.error('Error converting DOCX to HTML:', error);
      return 'Error converting DOCX to HTML.';
    }
  };

 // const handleFileChange = async (event) => {
 //    const file = event.target.files[0];
 //
 //    if (file) {
 //      const reader = new FileReader();
 //      reader.onload = async (event) => {
 //        const arrayBuffer = event.target.result;
 //        console.log(arrayBuffer);
 //        const result = await mammoth.convertToHtml({arrayBuffer});
 //       setHtmlContent(result.value);
 //      };
 //      reader.readAsArrayBuffer(file);
 //    }
 //  };




  return (
    <>
    <div>
    <Editor
       apiKey='your-api-key'
       onInit={(evt, editor) => editorRef.current = editor}
       initialValue={htmlContent}
       init={{
         height: 500,
         menubar: false,
         plugins: [
           'advlist', 'autolink', 'lists', 'link', 'image', 'charmap', 'preview',
           'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
           'insertdatetime', 'media', 'table', 'code', 'help', 'wordcount'
         ],
         toolbar: 'undo redo | blocks | ' +
           'bold italic forecolor | alignleft aligncenter ' +
           'alignright alignjustify | bullist numlist outdent indent | ' +
           'removeformat | help',
         content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }'
       }}
     />


           <input type="file" onChange={handleFileChange} />




        </div>

    </>
  );
}

export default Main;
