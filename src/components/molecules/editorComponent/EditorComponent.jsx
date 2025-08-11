import React, { useEffect, useState } from "react";
import { Editor } from "@monaco-editor/react";
import Editorbtn from "../../atoms/Editorbutton/Editorbtn";
const EditorComponent = () => {
  const [EditorState, setEditorState] = useState({
    theme: null,
  });
  const handleTheme = (editor, monaco) => {
    monaco.editor.defineTheme("Brilliance", EditorState.theme);
    monaco.editor.setTheme("Brilliance");
  };
  async function downloadTheme() {
    const response = await fetch("/Briliiance.json");
    const data = await response.json();
    setEditorState({ ...EditorState, theme: data });
  }
  useEffect(() => {
    downloadTheme();
  }, []);
  return (
    <div>
      {EditorState.theme && (
        <>
          <div className="flex ">
            <Editorbtn active={true} />
            <Editorbtn active={false} />
          </div>
          <Editor
            height={"100vh"}
            width={"100%"}
            defaultLanguage="javascript"
            defaultValue="// welcome to playground"
            options={{
              fontSize: 18,
              fontFamily: "monospace",
            }}
            onMount={handleTheme}
          ></Editor>
        </>
      )}
    </div>
  );
};

export default EditorComponent;
