import React from 'react';

const MARKED_PARTS = /(`[^`]+`|\*\*[^*]+\*\*)/;

interface RichTextProps {
  text: string;
}

const renderPart = (part: string, index: number): React.ReactNode => {
  if (part.startsWith('`')) return <code key={index}>{part.slice(1, -1)}</code>;
  if (part.startsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
  return part;
};

export const RichText: React.FC<RichTextProps> = ({ text }) => (
  <>{text.split(MARKED_PARTS).map(renderPart)}</>
);
