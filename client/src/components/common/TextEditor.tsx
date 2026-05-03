import { useRef, useMemo } from "react";
import dynamic from "next/dynamic";

// Dynamically import JoditEditor with SSR disabled
const JoditEditor = dynamic(() => import("jodit-react"), { ssr: false });

type TextEditorProps = {
  id?: string;
  placeholder?: string;
  value: string;           // Accept the content as a prop
  onChange: (value: string) => void;  // Function to handle content change
};

const TextEditor = ({ id, placeholder, value, onChange }: TextEditorProps) => {
  const editor = useRef(null);

  const config = useMemo(
    () => ({
      readonly: false,
      placeholder: placeholder || "Start typing...",
    }),
    [placeholder]
  );

  return (
    <div id={id}>
      <JoditEditor
        ref={editor}
        value={value}  // Use the value passed in as a prop
        config={config}
        onBlur={(newContent) => onChange(newContent)}  // Call onChange on blur to set value in Formik
        onChange={() => {}}  // Empty function for other change events
      />
    </div>
  );
};

export default TextEditor;
