import { Node, mergeAttributes } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';
import MindmapComponent from './Mindmap';

// Default mindmap data structure
const defaultMindmapData = {
  "name": "AI Marketing",
  "children": [
    {
      "name": "Analytics",
      "children": [
        { "name": "Customer Segmentation" },
        { "name": "Predictive Analytics" },
        { "name": "Behavioral Analysis" }
      ]
    },
    {
      "name": "Personalization",
      "children": [
        { "name": "Dynamic Content" },
        { "name": "Product Recommendations" },
        { "name": "Targeted Messaging" }
      ]
    },
    {
      "name": "Automation",
      "children": [
        { "name": "Chatbots" },
        { "name": "Email Marketing" },
        { "name": "Campaign Optimization" }
      ]
    }
  ]
};

export const MindmapExtension = Node.create({
  name: 'mindmap',

  group: 'block',

  atom: true,

  addAttributes() {
    return {
      mindmapData: {
        default: defaultMindmapData,
        parseHTML: element => {
          try {
            const data = element.getAttribute('data-mindmap-data');
            return data ? JSON.parse(data) : null;
          } catch {
            return null;
          }
        },
        renderHTML: attributes => {
          if (!attributes.mindmapData) {
            return {};
          }
          return {
            'data-mindmap-data': JSON.stringify(attributes.mindmapData),
          };
        },
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-type="mindmap"]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(HTMLAttributes, { 'data-type': 'mindmap' })];
  },

  addNodeView() {
    return ReactNodeViewRenderer(MindmapComponent);
  },
});

export default MindmapExtension;