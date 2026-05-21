import React, { useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Subscript from '@tiptap/extension-subscript';
import Superscript from '@tiptap/extension-superscript';
import { 
  Undo, Redo, Bold, Italic, Underline as UnderlineIcon, Strikethrough, 
  Subscript as SubIcon, Superscript as SuperIcon, Eraser,
  IndentDecrease, IndentIncrease, Maximize, Minimize, 
  LayoutTemplate, Code, Eye, Printer
} from 'lucide-react';

const RichTextEditor = ({ value, onChange }) => {
  // --- CUSTOM UI STATES ---
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showBlocks, setShowBlocks] = useState(false);
  const [isCodeView, setIsCodeView] = useState(false);
  const [codeValue, setCodeValue] = useState('');

  const editor = useEditor({
    extensions: [StarterKit, Underline, Subscript, Superscript],
    content: value || '',
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        className: 'prose dark:prose-invert max-w-none min-h-[200px] p-4 focus:outline-none text-[13px] text-formtext dark:text-gray-200',
      },
    },
  });

  if (!editor) return null;

  // --- CUSTOM ACTIONS ---
  const toggleCodeView = () => {
    if (isCodeView) {
      editor.commands.setContent(codeValue); // Save code back to visual editor
    } else {
      setCodeValue(editor.getHTML()); // Grab visual HTML for code editor
    }
    setIsCodeView(!isCodeView);
  };

  const handlePreview = () => {
    const newWindow = window.open();
    newWindow.document.write(`<html><body style="font-family: sans-serif; padding: 20px;">${editor.getHTML()}</body></html>`);
    newWindow.document.close();
  };

  const handlePrint = () => {
    const newWindow = window.open();
    newWindow.document.write(`<html><body style="font-family: sans-serif; padding: 20px;">${editor.getHTML()}</body></html>`);
    newWindow.document.close();
    newWindow.print();
  };

  // Helper for Toolbar Buttons
  const MenuBtn = ({ onClick, isActive, disabled, children, title }) => (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`p-1.5 rounded-[4px] transition-colors flex items-center justify-center
        ${isActive ? 'bg-theme-blue text-white' : 'text-[#4d5875] dark:text-dark-text-main hover:bg-[#e9ecef] dark:hover:bg-white/10'}
        ${disabled ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}
      `}
    >
      {children}
    </button>
  );

  return (
    <div className={`transition-all duration-300 bg-white dark:bg-dark-bg border border-[#ecf3fb] dark:border-white/10 rounded flex flex-col focus-within:border-[#5c67f7] 
      ${isFullscreen ? 'fixed inset-0 z-[9999] m-4 shadow-2xl' : 'relative w-full'}`}
    >
      <div className="flex flex-wrap items-center gap-0.5 p-1.5 border-b border-[#ecf3fb] dark:border-white/10 bg-[#f8f9fa] dark:bg-dark-bg rounded-t">
        
        {/* 1-2. Undo / Redo */}
        <MenuBtn onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()} title="Undo"><Undo size={14} strokeWidth={2.5} /></MenuBtn>
        <MenuBtn onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()} title="Redo"><Redo size={14} strokeWidth={2.5} /></MenuBtn>
        <div className="w-[1px] h-4 bg-gray-300 dark:bg-white/10 mx-1"></div>

        {/* 3-6. Formatting */}
        <MenuBtn onClick={() => editor.chain().focus().toggleBold().run()} isActive={editor.isActive('bold')} title="Bold"><Bold size={14} strokeWidth={2.5} /></MenuBtn>
        <MenuBtn onClick={() => editor.chain().focus().toggleUnderline().run()} isActive={editor.isActive('underline')} title="Underline"><UnderlineIcon size={14} strokeWidth={2.5} /></MenuBtn>
        <MenuBtn onClick={() => editor.chain().focus().toggleItalic().run()} isActive={editor.isActive('italic')} title="Italic"><Italic size={14} strokeWidth={2.5} /></MenuBtn>
        <MenuBtn onClick={() => editor.chain().focus().toggleStrike().run()} isActive={editor.isActive('strike')} title="Strike"><Strikethrough size={14} strokeWidth={2.5} /></MenuBtn>
        <div className="w-[1px] h-4 bg-gray-300 dark:bg-white/10 mx-1"></div>

        {/* 7-8. Sub / Super */}
        <MenuBtn onClick={() => editor.chain().focus().toggleSubscript().run()} isActive={editor.isActive('subscript')} title="Subscript"><SubIcon size={14} strokeWidth={2.5} /></MenuBtn>
        <MenuBtn onClick={() => editor.chain().focus().toggleSuperscript().run()} isActive={editor.isActive('superscript')} title="Superscript"><SuperIcon size={14} strokeWidth={2.5} /></MenuBtn>
        <div className="w-[1px] h-4 bg-gray-300 dark:bg-white/10 mx-1"></div>

        {/* 9. Eraser */}
        <MenuBtn onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()} title="Clear Formatting"><Eraser size={14} strokeWidth={2.5} /></MenuBtn>
        <div className="w-[1px] h-4 bg-gray-300 dark:bg-white/10 mx-1"></div>

        {/* 10-11. Outdent / Indent (Mapped to blockquote/list sinking for standard support) */}
        <MenuBtn onClick={() => editor.chain().focus().liftListItem('listItem').run()} title="Outdent"><IndentDecrease size={14} strokeWidth={2.5} /></MenuBtn>
        <MenuBtn onClick={() => editor.chain().focus().sinkListItem('listItem').run()} title="Indent"><IndentIncrease size={14} strokeWidth={2.5} /></MenuBtn>
        <div className="w-[1px] h-4 bg-gray-300 dark:bg-white/10 mx-1"></div>

        {/* 12. Fullscreen */}
        <MenuBtn onClick={() => setIsFullscreen(!isFullscreen)} isActive={isFullscreen} title="Fullscreen">
          {isFullscreen ? <Minimize size={14} strokeWidth={2.5} /> : <Maximize size={14} strokeWidth={2.5} />}
        </MenuBtn>
        <div className="w-[1px] h-4 bg-gray-300 dark:bg-white/10 mx-1"></div>

        {/* 13. Show Blocks */}
        <MenuBtn onClick={() => setShowBlocks(!showBlocks)} isActive={showBlocks} title="Show Blocks"><LayoutTemplate size={14} strokeWidth={2.5} /></MenuBtn>
        <div className="w-[1px] h-4 bg-gray-300 dark:bg-white/10 mx-1"></div>

        {/* 14. Code View */}
        <MenuBtn onClick={toggleCodeView} isActive={isCodeView} title="Code View"><Code size={14} strokeWidth={2.5} /></MenuBtn>
        
        <div className="flex-1"></div> {/* Pushes next icons to the right */}

        {/* 15. Preview */}
        <MenuBtn onClick={handlePreview} title="Preview"><Eye size={14} strokeWidth={2.5} /></MenuBtn>
        
        {/* 16. Print */}
        <MenuBtn onClick={handlePrint} title="Print"><Printer size={14} strokeWidth={2.5} /></MenuBtn>

      </div>



      <div className={`flex-1 overflow-y-auto cursor-text 
        ${isFullscreen ? 'min-h-[500px]' : 'min-h-[200px]'}
        /* Show Blocks Logic: Uses Tailwind arbitrary variants to apply dashed borders to all paragraphs/headings if active */
        ${showBlocks ? '[&_p]:border [&_p]:border-dashed [&_p]:border-gray-400 [&_p]:p-1 [&_h1]:border [&_h1]:border-dashed [&_h1]:border-gray-400 [&_h1]:p-1' : ''}
      `} 
      onClick={() => { if (!isCodeView) editor?.chain().focus().run() }}>
        
        {isCodeView ? (
          <textarea
            value={codeValue}
            onChange={(e) => setCodeValue(e.target.value)}
            className="w-full h-full min-h-[200px] p-4 bg-[#1e1e1e] text-[#d4d4d4] font-mono text-[13px] focus:outline-none resize-none"
            spellCheck="false"
          />
        ) : (
          <EditorContent editor={editor} />
        )}
      </div>
    </div>
  );
};

export default RichTextEditor;