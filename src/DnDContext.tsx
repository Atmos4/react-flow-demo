import { createContext, useContext, useState } from 'react';


export type NodeInfo = {
  label: string;
  type: 'input' | 'default' | 'output';
}
const defaultNode: NodeInfo = { label: "", type: 'default' };

const DnDContext = createContext<[NodeInfo | undefined, (info: NodeInfo) => void]>([undefined, (_) => { }]);

export const DnDProvider = ({ children }: { children: React.ReactNode }) => {
  const [selectedNode, setSelectedNode] = useState<NodeInfo | undefined>(defaultNode);

  return (
    <DnDContext.Provider value={[selectedNode, setSelectedNode]}>
      {children}
    </DnDContext.Provider>
  );
}

export default DnDContext;

export const useDnD = () => {
  return useContext(DnDContext);
}
