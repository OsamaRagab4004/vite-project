
import { Node, mergeAttributes } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';
import MCQQuizComponent from './MCQQuiz';

export const MCQQuizExtension = Node.create({
  name: 'mcqQuiz',

  group: 'block',

  atom: true,

  addAttributes() {
    return {
      selectedText: {
        default: '',
        parseHTML: element => element.getAttribute('data-selected-text') || '',
        renderHTML: attributes => {
          if (!attributes.selectedText) {
            return {}
          }
          return {
            'data-selected-text': attributes.selectedText,
          }
        },
      },
    }
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-type="mcq-quiz"]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(HTMLAttributes, { 'data-type': 'mcq-quiz' })];
  },

  addNodeView() {
    return ReactNodeViewRenderer(MCQQuizComponent);
  },
});

export default MCQQuizExtension;
