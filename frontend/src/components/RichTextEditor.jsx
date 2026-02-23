import React, { useState } from "react";
import ReactQuill, { Quill } from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

// 1️⃣ Define allowed fonts
const Font = Quill.import("formats/font");
Font.whitelist = [
  "sans-serif",
  "serif",
  "monospace",
  "arial",
  "times-new-roman",
  "comic-sans",
];
Quill.register(Font, true);

// 2️⃣ Define toolbar modules
const modules = {
  toolbar: [
    [{ font: Font.whitelist }], // font family dropdown
    [{ size: [] }], // text size dropdown
    ["bold", "italic", "underline", "strike"],
    [{ color: [] }, { background: [] }],
    [{ align: [] }],
    ["clean"],
  ],
};

// 3️⃣ Define formats used by editor
const formats = [
  "font",
  "size",
  "bold",
  "italic",
  "underline",
  "strike",
  "color",
  "background",
  "align",
];

function FontEditor({ value, setValue }) {
  // const [value, setValue] = useState("");

  return (
    <div className="p-4">
      <ReactQuill
        theme="snow"
        value={value}
        onChange={setValue}
        modules={modules}
        formats={formats}
        style={{
          height: 200,
        }}
      />
    </div>
  );
}

export default FontEditor;
