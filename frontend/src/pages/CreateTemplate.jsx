import React, { useEffect, useRef, useState } from "react";
import ReactQuill from "react-quill-new";
import Quill from "quill";
import "react-quill-new/dist/quill.snow.css";

/*
  QuillTemplateEditor
  - Single-file React component (default export)
  - Features:
    • Custom Slot blot (<span class="slot">{{name}}</span>)
    • Right-click custom context menu (Insert Variable, Copy, Delete, Duplicate)
    • Auto-add slot to slots panel when inserted
    • Drag-and-drop blocks list (for block management)
    • Toolbar button "Insert Slot" opens modal
    • Variable insertion modal + quick-create
    • Template preview modal
    • Auto-suggestion when typing `{{...`

  Notes:
  - Uses Tailwind classes for styling (you can replace with CSS if not using Tailwind)
  - Paste this file into your React project and import/render <QuillTemplateEditor />
  - You may need to install: react-quill-new, quill
*/

// ---- Register Slot Blot ----
const Inline = Quill.import("blots/inline");
class SlotBlot extends Inline {
  static create(value) {
    const node = super.create();
    node.setAttribute("class", "slot");
    node.setAttribute("data-slot", value);
    node.innerText = value;
    return node;
  }

  static formats(node) {
    return node.getAttribute("data-slot");
  }
}
SlotBlot.blotName = "slot";
SlotBlot.tagName = "span";
Quill.register(SlotBlot);

// ---- Helper utilities ----
const generatePlaceholder = (text) => `{{${text}}}`;

export default function QuillTemplateEditor() {
  const [value, setValue] = useState("");
  const [menuPos, setMenuPos] = useState(null);
  const [selectionText, setSelectionText] = useState("");
  const [slots, setSlots] = useState([]); // ['name', 'email'] -> stored without braces
  const [blocks, setBlocks] = useState([]); // simple block list for drag/drop

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalInput, setModalInput] = useState("");
  const [previewOpen, setPreviewOpen] = useState(false);

  const [suggestions, setSuggestions] = useState([]);
  const [suggestionPos, setSuggestionPos] = useState(null);

  const quillRef = useRef(null);
  const editorWrapperRef = useRef(null);
  const menuRef = useRef(null);
  const suggestionRef = useRef(null);

  // quill fonts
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

  // Toolbar modules - include a custom button placeholder
  const modules = {
    toolbar: {
      container: [
        [{ header: [1, 2, false] }],
        ["bold", "italic", "underline"],
        ["link"],
        [{ placeholder_button: "insert_slot" }],
        [{ align: [] }],
        [{ font: Font.whitelist }],
      ],
      handlers: {
        // we'll wire a custom button by querying DOM after mount
      },
    },
  };

  // ---- Selection and context menu logic ----
  useEffect(() => {
    const editorEl = editorWrapperRef.current?.querySelector(".ql-editor");
    if (!editorEl) return;

    const onSelect = () => {
      const text = window.getSelection().toString().trim();
      setSelectionText(text);
    };

    const onContext = (e) => {
      // only show for editor area
      e.preventDefault();
      setMenuPos({ x: e.pageX, y: e.pageY });
    };

    const closeMenu = (e) => {
      if (menuRef.current && menuRef.current.contains(e.target)) return;
      setMenuPos(null);
    };

    editorEl.addEventListener("mouseup", onSelect);
    editorEl.addEventListener("contextmenu", onContext);
    document.addEventListener("click", closeMenu);

    return () => {
      editorEl.removeEventListener("mouseup", onSelect);
      editorEl.removeEventListener("contextmenu", onContext);
      document.removeEventListener("click", closeMenu);
    };
  }, []);

  // ---- Toolbar: add Insert Slot button manually after mount ----
  useEffect(() => {
    const toolbar = editorWrapperRef.current?.querySelector(".ql-toolbar");
    if (!toolbar) return;

    // avoid adding multiple times
    if (toolbar.querySelector(".ql-insert-slot")) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ql-insert-slot px-2 py-1 ml-2 border rounded text-sm";
    btn.title = "Insert Slot";
    btn.innerText = "Insert Slot";
    btn.onclick = () => setIsModalOpen(true);

    toolbar.appendChild(btn);
  }, [editorWrapperRef.current]);

  // ---- Insert variable into Quill at selection ----
  const insertVariableAtSelection = (slotName) => {
    const quill = quillRef.current?.getEditor();
    if (!quill) return;

    const range = quill.getSelection(true);
    const placeholder = generatePlaceholder(slotName);

    if (range && range.length > 0) {
      // delete current selection
      quill.deleteText(range.index, range.length);
      quill.insertText(range.index, placeholder, "user");
      // replace inserted placeholder with blot
      quill.deleteText(range.index, placeholder.length);
      quill.insertEmbed(range.index, "slot", placeholder, "user");
      quill.setSelection(range.index + 1);
    } else if (range) {
      quill.insertEmbed(range.index, "slot", placeholder, "user");
      quill.setSelection(range.index + 1);
    }

    // add to slot list
    setSlots((prev) => {
      if (prev.includes(slotName)) return prev;
      return [...prev, slotName];
    });

    setIsModalOpen(false);
  };

  // ---- Context menu actions ----
  const handleCopy = async () => {
    try {
      if (selectionText) {
        await navigator.clipboard.writeText(selectionText);
      } else {
        const q = quillRef.current?.getEditor();
        const range = q.getSelection();
        if (range) {
          const text = q.getText(range.index, range.length);
          await navigator.clipboard.writeText(text);
        }
      }
      setMenuPos(null);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  const handleDeleteBlock = () => {
    const quill = quillRef.current.getEditor();
    const range = quill.getSelection(true);
    if (!range) return;
    const [line, offset] = quill.getLine(range.index);
    if (line) {
      const opsLength = line.length();
      const start = range.index - offset;
      quill.deleteText(start, opsLength);
    }
    setMenuPos(null);
  };

  const handleDuplicateBlock = () => {
    const quill = quillRef.current.getEditor();
    const range = quill.getSelection(true);
    if (!range) return;
    const [line, offset] = quill.getLine(range.index);
    if (line) {
      const html = line.domNode.outerHTML;
      const insertIndex = range.index + (line.length() || 0);
      // Insert a new line and the same HTML
      quill.insertText(insertIndex, "\n", "user");
      quill.clipboard.dangerouslyPasteHTML(insertIndex + 1, html);
    }
    setMenuPos(null);
  };

  const handleInsertVariableFromMenu = () => {
    // If there's a current selection text, offer it as suggestion
    const candidate = selectionText || "";
    if (!candidate) {
      setIsModalOpen(true);
    } else {
      insertVariableAtSelection(candidate);
    }
    setMenuPos(null);
  };

  // ---- Drag & drop blocks (simple representation) ----
  useEffect(() => {
    // parse blocks from content: split by <p> or lines for a naive approach
    const parser = new DOMParser();
    const doc = parser.parseFromString(value || "", "text/html");
    const paras = Array.from(doc.body.childNodes).map((n, idx) => ({
      id: idx + "-" + n.nodeName,
      html: n.outerHTML || n.textContent,
    }));
    setBlocks(paras);
  }, [value]);

  const onDragStart = (e, idx) => {
    e.dataTransfer.setData("text/plain", idx);
  };

  const onDropBlock = (e, idx) => {
    const from = Number(e.dataTransfer.getData("text/plain"));
    if (Number.isNaN(from)) return;
    const newBlocks = Array.from(blocks);
    const [moved] = newBlocks.splice(from, 1);
    newBlocks.splice(idx, 0, moved);
    // rebuild html from newBlocks and set value
    const html = newBlocks.map((b) => b.html).join("");
    setValue(html);
    setBlocks(newBlocks);
  };

  // ---- Auto-suggestion when typing {{ ----
  useEffect(() => {
    const quill = quillRef.current?.getEditor();
    if (!quill) return;

    const onTextChange = (delta, oldDelta, source) => {
      if (source !== "user") return;
      const range = quill.getSelection(true);
      if (!range) return;
      const textBefore = quill.getText(Math.max(0, range.index - 50), 50);
      const match = textBefore.match(/\{\{([a-zA-Z0-9_]*)$/);
      if (match) {
        const partial = match[1];
        const filtered = slots.filter((s) =>
          s.toLowerCase().includes(partial.toLowerCase())
        );
        if (filtered.length > 0) {
          // calculate position for suggestion box (very naive)
          const bounds = quill.getBounds(range.index);
          setSuggestionPos({
            left: bounds.left + bounds.width / 2,
            top: bounds.bottom + 20,
          });
          setSuggestions(filtered);
        } else {
          setSuggestions([]);
          setSuggestionPos(null);
        }
      } else {
        setSuggestions([]);
        setSuggestionPos(null);
      }
    };

    quill.on("text-change", onTextChange);
    return () => quill.off("text-change", onTextChange);
  }, [quillRef.current, slots]);

  const chooseSuggestion = (slot) => {
    const quill = quillRef.current.getEditor();
    const range = quill.getSelection(true);
    if (!range) return;

    // delete the partial '{{partial' and insert slot blot
    // find start of '{{' before current index
    const textBefore = quill.getText(Math.max(0, range.index - 50), 50);
    const match = textBefore.match(/\{\{([a-zA-Z0-9_]*)$/);
    if (!match) return;
    const partialLen = match[0].length;
    const start = range.index - partialLen;

    quill.deleteText(start, partialLen);
    quill.insertEmbed(start, "slot", generatePlaceholder(slot), "user");
    quill.setSelection(start + 1);

    setSuggestions([]);
    setSuggestionPos(null);
  };

  // ---- Template preview ----
  const renderPreview = () => {
    // a very simple preview: show HTML with slots highlighted
    return (
      <div className="p-4 max-h-[60vh] overflow-auto bg-white border rounded text-start">
        <div dangerouslySetInnerHTML={{ __html: value }} />
      </div>
    );
  };

  // ---- Modal for variable insertion ----
  const handleModalInsert = () => {
    const name = modalInput.trim();
    if (!name) return;
    insertVariableAtSelection(name);
    setModalInput("");
  };

  // ---- small styles injected for slot look and suggestion box ----
  const inlineStyles = (
    <style>{`
      .slot { background: #fff3cd; color: #856404; padding: 3px 6px; border-radius: 4px; border: 1px solid #ffeeba; font-weight: 500; display: inline-block; }
      .custom-context-menu { min-width: 180px; }
      .suggestion-box { position: absolute; z-index: 60; background: white; border: 1px solid #e5e7eb; border-radius: 6px; box-shadow: 0 4px 10px rgba(0,0,0,0.06); }
    `}</style>
  );

  const createTemplate = async () => {
    alert(slots, name, value);
  };

  return (
    <section className="p-4">
      {inlineStyles}

      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xl font-semibold">Template Editor</h3>
        <div className="space-x-2">
          <button
            className="px-3 py-1 border rounded"
            onClick={() => setPreviewOpen(true)}
          >
            Preview
          </button>
          <button
            className="px-3 py-1 border rounded"
            onClick={() => {
              // quick export slots
              const html = value;
              const blob = new Blob([html], { type: "text/html" });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = "template.html";
              a.click();
              URL.revokeObjectURL(url);
            }}
          >
            Export HTML
          </button>
        </div>
      </div>

      <div className="md:flex gap-4">
        <div className="w-1/3 space-y-4">
          <div className="p-2 border border-gray-200 rounded">
            <label className="block mb-2 font-medium">Template Name</label>
            <input
              placeholder="My Template"
              className="w-full border border-gray-200 focus:border-blue-300 focus:outline-0 transition p-2 rounded"
            />
          </div>

          <div className="p-2 border border-gray-200 rounded">
            <div className="flex justify-between items-center mb-2">
              <h4 className="font-medium">Slots</h4>
              <button
                className="text-sm px-2 py-1 border border-gray-200 rounded"
                onClick={() => {
                  setIsModalOpen(true);
                }}
              >
                New
              </button>
            </div>
            {slots.length === 0 ? (
              <div className="text-sm text-gray-500">No slots yet</div>
            ) : (
              <ul className="space-y-1">
                {slots.map((s, i) => (
                  <li
                    key={s}
                    className="flex items-center justify-between bg-white p-1 rounded"
                  >
                    <span className="text-sm">{generatePlaceholder(s)}</span>
                    <div className="flex gap-2">
                      <button
                        className="text-xs px-2 py-0.5 border border-gray-200 rounded"
                        onClick={() => {
                          // insert slot at cursor
                          insertVariableAtSelection(s);
                        }}
                      >
                        Insert
                      </button>
                      <button
                        className="text-xs px-2 py-0.5 border border-gray-200 rounded"
                        onClick={() => {
                          setSlots((prev) => prev.filter((x) => x !== s));
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="p-2 border border-gray-200 rounded">
            <h4 className="font-medium mb-2">Blocks (drag to reorder)</h4>
            {blocks.length === 0 ? (
              <div className="text-sm text-gray-500">
                No blocks (start typing)
              </div>
            ) : (
              <div className="space-y-2 max-h-48 overflow-auto">
                {blocks.map((b, i) => (
                  <div
                    key={b.id}
                    draggable
                    onDragStart={(e) => onDragStart(e, i)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => onDropBlock(e, i)}
                    className="p-2 bg-white border border-gray-200 rounded cursor-move"
                  >
                    <div dangerouslySetInnerHTML={{ __html: b.html }} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="w-2/3">
          <div ref={editorWrapperRef} className="rounded bg-white">
            <ReactQuill
              ref={quillRef}
              theme="snow"
              value={value}
              onChange={setValue}
              modules={modules}
              style={{ height: 250 }}
            />
          </div>
        </div>
      </div>

      <div className="my-4">
        <button
          onClick={createTemplate}
          className="p-2 bg-primary text-white px-3 rounded-md transition duration-300; hover:bg-primary-light"
        >
          Create Template
        </button>
      </div>

      {/* Context menu */}
      {menuPos && (
        <ul
          ref={menuRef}
          className="custom-context-menu absolute bg-white shadow-lg rounded p-1 z-50 text-sm"
          style={{ top: menuPos.y, left: menuPos.x }}
        >
          <li
            className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
            onClick={handleInsertVariableFromMenu}
          >
            Insert Variable
          </li>
          <li
            className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
            onClick={handleCopy}
          >
            Copy Text
          </li>
          <li
            className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
            onClick={handleDeleteBlock}
          >
            Delete Block
          </li>
          <li
            className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
            onClick={handleDuplicateBlock}
          >
            Duplicate Block
          </li>
        </ul>
      )}

      {/* Suggestion box */}
      {suggestions.length > 0 && suggestionPos && (
        <div
          ref={suggestionRef}
          className="suggestion-box"
          style={{ left: suggestionPos.left, top: suggestionPos.top }}
        >
          {suggestions.map((s) => (
            <div
              key={s}
              className="px-3 py-2 hover:bg-gray-50 cursor-pointer"
              onClick={() => chooseSuggestion(s)}
            >
              {generatePlaceholder(s)}
            </div>
          ))}
        </div>
      )}

      {/* Modal for insertion */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded p-4 w-[420px]">
            <h4 className="font-semibold mb-2">Insert Variable</h4>
            <input
              value={modalInput}
              onChange={(e) => setModalInput(e.target.value)}
              placeholder="variable_name (no braces)"
              className="w-full border p-2 rounded mb-2"
            />
            <div className="flex gap-2 justify-end">
              <button
                className="px-3 py-1 border rounded"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </button>
              <button
                className="px-3 py-1 border rounded"
                onClick={handleModalInsert}
              >
                Insert
              </button>
            </div>
            <div className="mt-3 text-sm text-gray-500">
              Existing slots:{" "}
              {slots.length === 0
                ? "(none)"
                : slots.map((s) => generatePlaceholder(s)).join(", ")}
            </div>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {previewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded p-4 w-3/4 max-h-[80vh] overflow-auto">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-semibold">Template Preview</h4>
              <button
                className="px-3 py-1 border rounded"
                onClick={() => setPreviewOpen(false)}
              >
                Close
              </button>
            </div>
            {renderPreview()}
          </div>
        </div>
      )}
    </section>
  );
}
