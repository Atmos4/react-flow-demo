import React from 'react';
import { useDnD, type NodeInfo } from './DnDContext';

export default () => {
  const [_, setType] = useDnD();

  const onDragStart = (event: React.DragEvent<HTMLElement>, nodeType: NodeInfo) => {
    setType(nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside>
      <div className="description">You can drag these nodes to the pane on the right.</div>
      <div className="dndnode input" onDragStart={(event) => onDragStart(event, { label: 'Scanner', type: 'input' })} draggable>
        Scanner
      </div>
      <div className="dndnode" onDragStart={(event) => onDragStart(event, { label: 'Edge trimmer', type: 'default' })} draggable>
        Edge trimmer
      </div>
      <div className="dndnode output" onDragStart={(event) => onDragStart(event, { label: 'Winder', type: 'output' })} draggable>
        Winder
      </div>
    </aside>
  );
};

