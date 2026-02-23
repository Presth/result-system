import { EllipsisVertical, LayoutPanelTop, Plus } from "lucide-react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { educationTemplates } from "../dummydata/templates";
import { Link, useNavigate } from "react-router-dom";

function Templates() {
  const [templates, setTemplates] = useState([]);
  useEffect(() => {
    setTemplates(educationTemplates);
  }, []);
  return (
    <section className="p-4">
      <h4 className="text-2xl font-saira-bold p-4 text-start border-b-2 border-gray-100">
        Templates
        <div className="float-end flex gap-2">
          <button
            className="p-2 bg-gray-100 text-sm font-saira-medium rounded-md"
            title="Switch to grid view"
          >
            <LayoutPanelTop size={20} strokeWidth={1} />
          </button>
          <Link
            to={"/templates/add"}
            className="p-2 bg-gray-100 text-sm font-saira-medium rounded-md"
          >
            <Plus strokeWidth={1} className="inline my-auto me-1" size={16} />
            Create New
          </Link>
        </div>
      </h4>
      <div className="p-2 p-md-4">
        {templates.length === 0 ? (
          <div className="text-gray-500 py-24">No Templates created yet!!</div>
        ) : (
          templates.map((template) => (
            <Template template={template} key={template.id} />
          ))
        )}
      </div>
    </section>
  );
}

const Template = ({ template }) => {
  const navigate = useNavigate();
  const [isContextMenuOpen, setIsContextMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const closeContextMenu = useCallback(() => {
    setIsContextMenuOpen(false);
  }, []);

  useEffect(() => {
    if (isContextMenuOpen) {
      document.addEventListener("mousedown", closeContextMenu);
    } else {
      document.removeEventListener("mousedown", closeContextMenu);
    }
    return () => {
      document.removeEventListener("mousedown", closeContextMenu);
    };
  }, [isContextMenuOpen, closeContextMenu]);

  const handleContextMenu = (e) => {
    e.preventDefault();
    // Stop event propagation to prevent immediate closing from document mousedown listener
    e.stopPropagation();
    setIsContextMenuOpen(true);
  };

  const handleDoubleClick = () => {
    navigate("/");
  };

  const handleMenuClick = (e) => {
    e.stopPropagation(); // Prevents closing the menu immediately
  };

  return (
    <div
      className="border-b p-3 p-md-8 border-gray-100 last:border-b-0 transition duration-300 hover:bg-gray-50 flex text-start relative"
      onContextMenu={handleContextMenu}
      onDoubleClick={handleDoubleClick}
    >
      <Link className="flex-1 my-auto" to={`/templates`}>
        {template.name || "Untitled"}
      </Link>

      {/* Options Button (Kept for consistency if a left-click menu is also desired) */}
      <button
        className="hover:bg-gray-200 p-1 rounded-full relative group"
        onClick={(e) => {
          e.stopPropagation();
          setIsContextMenuOpen((prev) => !prev);
        }}
      >
        <EllipsisVertical strokeWidth={1} />
      </button>

      {/* Context Menu / Options Menu */}
      {isContextMenuOpen && (
        <ul
          ref={menuRef}
          className="absolute right-0 -top-0.5 mt-1 w-[180px] bg-white shadow-md border border-gray-100 p-1 text-sm text-left rounded-md z-20"
          onClick={handleMenuClick}
        >
          <li
            className="p-2 px-3 border-b border-gray-100 hover:bg-gray-100 rounded-sm cursor-pointer"
            onClick={closeContextMenu}
          >
            Rename
          </li>
          <li
            className="p-2 px-3 hover:bg-gray-100 rounded-sm cursor-pointer"
            onClick={closeContextMenu}
          >
            Download Template
          </li>
        </ul>
      )}
    </div>
  );
};

export default Templates;
