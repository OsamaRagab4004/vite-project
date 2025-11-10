import { Node, mergeAttributes } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';
import AudioRecorderComponent from './AudioRecorder';

export const AudioRecorderExtension = Node.create({
  name: 'audioRecorder',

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
    };
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-type="audio-recorder"]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(HTMLAttributes, { 'data-type': 'audio-recorder' })];
  },

  addNodeView() {
    return ReactNodeViewRenderer(AudioRecorderComponent);
  },
});

export default AudioRecorderExtension;