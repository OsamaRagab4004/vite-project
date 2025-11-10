import { Node, mergeAttributes } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';
import AudioClipComponent from './AudioClip';

export const AudioClipExtension = Node.create({
  name: 'audioClip',

  group: 'block',

  atom: true,

  addAttributes() {
    return {
      audioUrl: {
        default: '',
        parseHTML: element => element.getAttribute('data-audio-url'),
        renderHTML: attributes => {
          if (!attributes.audioUrl) {
            return {};
          }
          return {
            'data-audio-url': attributes.audioUrl,
          };
        },
      },
      fileName: {
        default: '',
        parseHTML: element => element.getAttribute('data-file-name'),
        renderHTML: attributes => {
          if (!attributes.fileName) {
            return {};
          }
          return {
            'data-file-name': attributes.fileName,
          };
        },
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-type="audio-clip"]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(HTMLAttributes, { 'data-type': 'audio-clip' })];
  },

  addNodeView() {
    return ReactNodeViewRenderer(AudioClipComponent);
  },
});

export default AudioClipExtension;